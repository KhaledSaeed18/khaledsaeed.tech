import type { Metadata } from "next"

import { siteConfig, siteIdentity } from "@/lib/site"

/** Roughly where a search result truncates a title. */
const TITLE_MAX = 60

/**
 * Complete per-page metadata: title, description, canonical, and Open Graph
 * and X cards that describe this page rather than inheriting the home page's.
 * OG images come from each route's opengraph-image file.
 */
export function pageMeta({
  title,
  description,
  path,
  canonical,
  type = "website",
  keywords,
  publishedTime,
  modifiedTime,
  tags,
}: {
  title: string
  description: string
  path: string
  /** Defaults to `path`. Articles point at their original on DEV. */
  canonical?: string
  type?: "website" | "article" | "profile"
  keywords?: string[]
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
}): Metadata {
  const full = `${title} | ${siteIdentity}`
  // Search results cut a title near 60 characters. When the full identity
  // would push a page's own words out, the name alone closes the title.
  const fits = full.length <= TITLE_MAX
  return {
    title: fits ? title : { absolute: `${title} | ${siteConfig.name}` },
    description,
    keywords,
    alternates: { canonical: canonical ?? path },
    openGraph: {
      type,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
      title: full,
      description,
      ...(type === "article"
        ? { publishedTime, modifiedTime, tags, authors: [siteConfig.url] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
    },
  }
}
