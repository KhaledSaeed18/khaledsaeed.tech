import type { Metadata } from "next"
import { Fragment } from "react"

import { abs, BreadcrumbJsonLd, JsonLd, personRef } from "@/components/json-ld"
import { FactStrip, type Fact } from "@/components/print/fact-strip"
import { PageIntro } from "@/components/print/page-intro"
import { WorkLedger } from "@/components/work/work-ledger"
import { orgHref, orgList } from "@/lib/content/orgs"
import { catalog, groupOrder, groups } from "@/lib/content/projects"
import { repoKey } from "@/lib/content/orgs"
import { getMyRepos } from "@/lib/data/github"
import { formatNumber } from "@/lib/format"
import { pageMeta } from "@/lib/metadata"
import { siteConfig, siteIdentity } from "@/lib/site"

export const metadata: Metadata = pageMeta({
  title: "Work",
  description: `${catalog.length} open-source projects by ${siteIdentity}, each with a case study: multi-tenant platforms, developer CLIs, native macOS apps, Linux system tools and embedded systems.`,
  path: "/work",
  keywords: [
    "Khaled Saeed projects",
    "KhaledSaeed18",
    "open source portfolio",
    "case studies",
    ...orgList.map((o) => o.name),
    ...groupOrder.map((g) => groups[g].title),
  ],
})

export default async function WorkPage() {
  const repos = await getMyRepos()
  const stars = catalog.reduce(
    (n, p) => n + (repos[repoKey(p.repo, p.org)]?.stars ?? 0),
    0
  )
  const languages = new Set(
    catalog.flatMap((p) =>
      p.stack.filter((s) =>
        ["TypeScript", "Python", "Swift", "Go", "Rust", "C", "MATLAB"].includes(
          s
        )
      )
    )
  )
  const measured = catalog.reduce((n, p) => n + (p.proof?.length ?? 0), 0)
  const releases = catalog.reduce(
    (n, p) =>
      n + (p.timeline?.filter((m) => /^v?\d+\.\d+/.test(m.title)).length ?? 0),
    0
  )
  const totals: Fact[] = [
    ["projects", catalog.length],
    ["languages", languages.size],
    ["releases", releases],
    ["measured figures", measured],
    ...(Object.keys(repos).length
      ? ([["github stars", formatNumber(stars)]] as Fact[])
      : []),
  ]

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "home" }, { label: "work" }]}
        title="Work"
        lede={
          <>
            Everything here is open source, published as{" "}
            <a
              href={`https://github.com/${siteConfig.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hit-area text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand"
            >
              {siteConfig.username}
            </a>
            {orgList.map((o) => (
              <Fragment key={o.login}>
                , with {o.holds} under{" "}
                <a
                  href={orgHref(o.login)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hit-area text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-brand"
                >
                  {o.name}
                </a>
              </Fragment>
            ))}
            . Each job opens a case study: the problem, how it works, what was
            measured, the decisions behind it and how to try it.
          </>
        }
        meta={`${catalog.length} projects`}
      >
        <FactStrip facts={totals} className="mt-12" />
      </PageIntro>

      <div className="frame mt-12">
        <WorkLedger
          projects={catalog}
          groups={groupOrder.map((key) => ({ key, ...groups[key] }))}
        />
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": abs("/work"),
          name: "Work",
          description: `Open-source projects by ${siteIdentity}, each with a case study.`,
          url: abs("/work"),
          author: personRef,
          ...(orgList.length
            ? {
                mentions: orgList.map((o) => ({
                  "@type": "Organization",
                  "@id": abs(`/#${o.login}`),
                  name: o.name,
                  url: orgHref(o.login),
                })),
              }
            : {}),
          mainEntity: {
            "@type": "ItemList",
            "@id": abs("/work#catalog"),
            name: `Projects by ${siteConfig.name}`,
            numberOfItems: catalog.length,
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            itemListElement: catalog.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              description: p.tagline,
              url: abs(`/work/${p.slug}`),
              item: { "@id": abs(`/work/${p.slug}#project`) },
            })),
          },
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />
    </>
  )
}
