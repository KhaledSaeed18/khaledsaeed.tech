import type { Metadata } from "next"

import { abs, BreadcrumbJsonLd, JsonLd, personRef } from "@/components/json-ld"
import { PageIntro } from "@/components/print/page-intro"
import { WritingArchive } from "@/components/writing/archive"
import { getArticle, getArticles } from "@/lib/data/devto"
import { yearOf } from "@/lib/format"
import { kicker, standfirst } from "@/lib/writing"
import { pageMeta } from "@/lib/metadata"

export const metadata: Metadata = {
  ...pageMeta({
    title: "Writing",
    description:
      "Articles by Khaled Saeed (KhaledSaeed18): practical write-ups on building software and what was learned doing it, published here first and shared on DEV.",
    path: "/writing",
  }),
  alternates: {
    canonical: "/writing",
    types: { "application/rss+xml": "/writing/rss.xml" },
  },
}

export default async function WritingPage() {
  const articles = await getArticles()
  const decks = new Map(
    await Promise.all(
      articles.map(
        async (a) =>
          [
            a.id,
            standfirst(
              a,
              a.summarized ? undefined : (await getArticle(a.slug))?.html,
              {
                min: 120,
                max: 260,
              }
            ),
          ] as const
      )
    )
  )
  const issues = articles.map((a, i) => ({
    no: articles.length - i,
    year: yearOf(a.publishedAt),
    title: a.title,
    slug: a.slug,
    date: a.publishedAt,
    minutes: a.readingMinutes,
    cover: a.cover,
    topic: kicker(a),
    tags: a.tags,
    deck: decks.get(a.id) ?? a.description,
  }))
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "home" }, { label: "writing" }]}
        title="Writing"
        lede="Practical write-ups, published here first and shared on DEV. Mostly the things I had to figure out the long way, written down so the next person does not."
        meta={
          <div className="flex gap-4">
            {issues.length > 0 && (
              <a href="#archive" className="hit-area hover:text-foreground">
                archive<span className="hidden sm:inline"> ↓</span>
              </a>
            )}
            <a
              href="/writing/rss.xml"
              className="hit-area transition-colors hover:text-foreground"
            >
              rss
            </a>
          </div>
        }
      />

      <div className="frame mt-12">
        {articles.length === 0 ? (
          <p className="text-muted-foreground">
            Articles are loading from DEV. Read them at{" "}
            <a
              href="https://dev.to/khaledsaeed18"
              className="underline underline-offset-4"
            >
              dev.to/khaledsaeed18
            </a>
            .
          </p>
        ) : (
          <WritingArchive issues={issues} />
        )}
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": abs("/writing#blog"),
          name: "Writing by Khaled Saeed",
          description:
            "Articles by Khaled Saeed on authentication, rendering in Next.js, backend architecture and developer tooling.",
          url: abs("/writing"),
          inLanguage: "en",
          author: personRef,
          publisher: personRef,
          blogPost: articles.map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            description: decks.get(a.id) ?? a.description,
            url: abs(`/writing/${a.slug}`),
            datePublished: a.publishedAt,
            dateModified: a.editedAt ?? a.publishedAt,
            keywords: a.tags.join(", "),
            author: personRef,
          })),
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Writing", path: "/writing" },
        ]}
      />
    </>
  )
}
