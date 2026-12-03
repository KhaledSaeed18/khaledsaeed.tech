import type { MetadataRoute } from "next"

import { certificationsUpdatedAt } from "@/lib/content/certifications"
import { educationUpdatedAt } from "@/lib/content/education"
import { experienceUpdatedAt } from "@/lib/content/experience"
import { featuredProjects, projects } from "@/lib/content/projects"
import { getArticles } from "@/lib/data/devto"
import { siteConfig } from "@/lib/site"

// An article is listed once its canonical URL on DEV points here; until
// then its original is on DEV and it is left out.
export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles()
  // Dates describe content changes, never the time an unrelated build ran.
  // Omit lastModified when a page has no recorded content-update date.
  const latestUpdate = (entries: typeof projects, pageUpdatedAt?: string) =>
    [
      ...entries.flatMap((p) => (p.updatedAt ? [p.updatedAt] : [])),
      ...(pageUpdatedAt ? [pageUpdatedAt] : []),
    ]
      .sort()
      .at(-1)
  const url = (p: string) => `${siteConfig.url}${p}`
  const pages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      // the home page carries featured work and the credentials section
      lastModified: [
        latestUpdate(featuredProjects, siteConfig.profileUpdatedAt),
        educationUpdatedAt,
        certificationsUpdatedAt,
      ]
        .filter(Boolean)
        .sort()
        .at(-1),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: url("/work"),
      lastModified: latestUpdate(projects),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: url("/experience"),
      lastModified: experienceUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      // the specifications on /about draw from every record
      url: url("/about"),
      lastModified: [
        siteConfig.profileUpdatedAt,
        educationUpdatedAt,
        certificationsUpdatedAt,
        experienceUpdatedAt,
      ]
        .sort()
        .at(-1),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: url("/about/education"),
      lastModified: educationUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: url("/about/certifications"),
      lastModified: certificationsUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: url("/writing"),
      // the newest article; they are sorted newest first
      lastModified: articles[0]?.publishedAt.slice(0, 10),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: url("/contact"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ]
  const work: MetadataRoute.Sitemap = projects.map((p) => ({
    url: url(`/work/${p.slug}`),
    lastModified: p.updatedAt,
    changeFrequency: "monthly",
    priority: p.featured ? 0.8 : 0.6,
    ...(p.screens?.length
      ? { images: p.screens.map((s) => url(`/work/${p.slug}/${s.src}.png`)) }
      : {}),
  }))
  const writing: MetadataRoute.Sitemap = articles
    .filter((a) => a.ours)
    .map((a) => ({
      url: url(`/writing/${a.slug}`),
      lastModified: (a.editedAt ?? a.publishedAt).slice(0, 10),
      changeFrequency: "yearly",
      priority: 0.7,
    }))
  return [...pages, ...work, ...writing]
}
