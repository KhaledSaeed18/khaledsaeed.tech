/**
 * Articles published on DEV. Pulled at build time and revalidated daily, so a
 * new post or an edit shows up within the day, without a deploy; to skip
 * the wait, POST to /api/revalidate. Every page links back to the post on
 * DEV. Which copy is the original is decided on DEV: a post whose canonical
 * URL there points at this site is ours, and search engines are told so.
 */

import { siteConfig } from "@/lib/site"

const USER = "khaledsaeed18"
const HOUR = 60 * 60
const DAY = HOUR * 24
/** Cache tag on every DEV request; /api/revalidate drops it on demand. */
export const DEVTO_TAG = "devto"

export type Article = {
  id: number
  /** Our slug: DEV's slug without its random suffix. */
  slug: string
  devSlug: string
  title: string
  description: string
  /** The post on DEV. */
  url: string
  /**
   * True when the post's canonical URL on DEV is its page here, so this
   * site is the original and DEV the copy. Otherwise DEV is the original.
   */
  ours: boolean
  publishedAt: string
  editedAt: string | null
  readingMinutes: number
  reactions: number
  comments: number
  tags: string[]
  cover: string | null
  /** True when `description` is hand-written here, not DEV's excerpt. */
  summarized: boolean
}

/**
 * Hand-written summaries, by our slug, for pieces whose DEV excerpt does not
 * read as a sentence: DEV builds it from the first characters of the post,
 * headings included.
 */
const SUMMARY: Record<string, string> = {
  "csr-vs-ssr-in-nextjs":
    "How client-side and server-side rendering work in Next.js, what each one costs in load time, SEO and server work, and how to choose between them.",
  "microservices-solve-a-problem-you-dont-have":
    "What microservices actually solve, what they cost a small team, and why a well-structured monolith is the better start for most products.",
  "access-and-refresh-tokens-in-token-based-authentication":
    "Why token-based authentication uses both access and refresh tokens, how the two work together, and how to store, rotate and revoke them safely.",
  "automatically-set-access-tokens-in-postman-after-login-no-more-copy-paste":
    "A short Postman script that saves the access token from your login response to an environment variable, so every other request uses it automatically.",
  "i-tried-to-prove-my-secret-sharing-tool-correct-in-lean-4-the-proof-found-an-attack":
    "Building a Shamir's Secret Sharing tool in Lean 4 and proving it correct: Galois fields, perfect secrecy, and the failed proof that exposed a real forgery attack the tests had missed.",
}

type DevListItem = {
  id: number
  slug: string
  title: string
  description: string
  url: string
  canonical_url: string
  published_at: string
  edited_at: string | null
  reading_time_minutes: number
  public_reactions_count: number
  comments_count: number
  tag_list: string[] | string
  cover_image: string | null
}

function normalize(a: DevListItem): Article {
  // DEV always appends a short random segment; drop it for a clean URL
  const slug = a.slug.replace(/-[a-z0-9]+$/, "")
  return {
    id: a.id,
    slug,
    devSlug: a.slug,
    title: stripEmoji(a.title),
    description: SUMMARY[slug] ?? stripEmoji(a.description),
    url: a.url,
    ours:
      (a.canonical_url ?? "").replace(/\/$/, "") ===
      `${siteConfig.url}/writing/${slug}`,
    publishedAt: a.published_at,
    editedAt: a.edited_at,
    readingMinutes: a.reading_time_minutes,
    reactions: a.public_reactions_count,
    comments: a.comments_count,
    tags: Array.isArray(a.tag_list)
      ? a.tag_list
      : a.tag_list.split(",").map((t) => t.trim()),
    cover: fullCover(a.cover_image),
    summarized: slug in SUMMARY,
  }
}

/** DEV hands out a 1000 x 420 crop; ask its image CDN for the full card. */
const fullCover = (url: string | null) =>
  url?.replace(/width=\d+,height=\d+/, "width=2000,height=840") ?? null

/** Brand rule: no emoji anywhere in the UI, including imported titles. */
export const stripEmoji = (s: string) =>
  s
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim()

export async function getArticles(): Promise<Article[]> {
  try {
    // DEV's CDN keeps a list response for days and only purges it when a
    // post in it changes, so a new post never reaches a URL that was cached
    // before it existed. Its cache key is the known parameters only, so the
    // page size is what changes: 100 to 999, always the whole list. It
    // changes hourly, not daily, so a refresh asked for through
    // /api/revalidate after a new post reads a list DEV has not cached.
    const size = 100 + (Math.floor(Date.now() / (HOUR * 1000)) % 900)
    const res = await fetch(
      `https://dev.to/api/articles?username=${USER}&per_page=${size}`,
      {
        next: { revalidate: DAY, tags: [DEVTO_TAG] },
        headers: { accept: "application/vnd.forem.api-v1+json" },
      }
    )
    if (!res.ok) return []
    const list = (await res.json()) as DevListItem[]
    return list
      .map(normalize)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  } catch {
    return []
  }
}

export async function getArticle(
  slug: string
): Promise<(Article & { html: string }) | null> {
  const meta = (await getArticles()).find((a) => a.slug === slug)
  if (!meta) return null
  try {
    const res = await fetch(
      `https://dev.to/api/articles/${USER}/${meta.devSlug}`,
      {
        next: { revalidate: DAY, tags: [DEVTO_TAG] },
        headers: { accept: "application/vnd.forem.api-v1+json" },
      }
    )
    if (!res.ok) return null
    const full = (await res.json()) as { body_html: string }
    return { ...meta, html: cleanHtml(full.body_html) }
  } catch {
    return null
  }
}

/**
 * DEV already sanitizes post HTML; this strips what we never want inline
 * (scripts, embeds, inline handlers) and the empty anchor tags DEV puts
 * inside every heading.
 */
function cleanHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<(iframe|style|object|embed|form)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<(iframe|object|embed|link|meta|base)\b[^>]*>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(href|src)\s*=\s*(["']?)\s*(javascript|vbscript|data):[^"'\s>]*\2/gi,
      ""
    )
    .replace(/<a name="([^"]+)" href="#[^"]*">\s*<\/a>/g, "")
    .replace(/<h([1-6])>\s*/g, "<h$1>")
    .replace(/<div class="highlight__panel[\s\S]*?<\/div>\s*<\/div>/g, "")
}
