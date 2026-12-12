import type { Metadata } from "next"

import { CompanyWork } from "@/components/experience/company-work"
import { RunStrip } from "@/components/experience/run-strip"
import { ContactSheet } from "@/components/home/contact-sheet"
import {
  abs,
  BreadcrumbJsonLd,
  employmentLd,
  JsonLd,
  personRef,
} from "@/components/json-ld"

import { FactStrip, type Fact } from "@/components/print/fact-strip"
import { PageIntro } from "@/components/print/page-intro"
import { Rule, Sheet, SpecLabel } from "@/components/print/sheet"
import { SheetLink } from "@/components/print/sheet-link"
import {
  careerStart,
  companyMonths,
  currentCompany,
  currentRole,
  employers,
  experience,
  formatTenure,
  monthsBetween,
  roleMonths,
  spanOf,
  type Company,
} from "@/lib/content/experience"
import { formatMonth } from "@/lib/format"
import { pageMeta } from "@/lib/metadata"
import { siteIdentity } from "@/lib/site"

// The tenure and the open chapter count up to the day, so re-render daily.
export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: "Experience",
  description: `${siteIdentity} is a software engineer at JSS Technology, after an internship and a full-stack role at 3E Tech in Beirut. Client work since ${formatMonth(careerStart)}.`,
  path: "/experience",
})

export default function ExperiencePage() {
  const total = formatTenure(monthsBetween(careerStart))
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/", label: "home" }, { label: "experience" }]}
        title="Experience"
        lede={`${total} of client work without a gap, in two companies. An internship at a Beirut software startup that turned into a full-stack developer role, then a software engineer role at a company that builds across web, mobile, desktop and AI. The projects belong to the clients, so they are described here by what they do, not by name.`}
        meta={
          <span className="hidden sm:inline">
            since {formatMonth(careerStart).toLowerCase()}
          </span>
        }
      />

      <div className="frame mt-20">
        <section id="timeline" className="scroll-mt-24" aria-labelledby="run">
          <div className="flex items-end justify-between gap-6">
            <SpecLabel>the run so far</SpecLabel>
            <p className="font-mono text-xs text-muted-foreground">
              one cell a month
            </p>
          </div>
          <Rule className="mt-3" />
          <h2 id="run" className="sr-only">
            Timeline
          </h2>
          <div data-reveal className="mt-10">
            <RunStrip />
          </div>
        </section>
      </div>

      <div className="mt-24 space-y-32 sm:space-y-40">
        {experience.map((c, i) => (
          <Employer key={c.slug} company={c} index={i + 1} />
        ))}

        <nav
          aria-label="Related pages"
          className="frame grid gap-4 sm:grid-cols-2"
        >
          <SheetLink href="/about" eyebrow="the person" title="About" />
          <SheetLink
            href="/about/education"
            eyebrow="the degrees"
            title="Education"
            alignEnd
          />
        </nav>
      </div>

      <div className="mt-32">
        <ContactSheet index={experience.length + 1} />
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": abs("/experience"),
              url: abs("/experience"),
              name: "Experience",
              description: metadata.description,
              isPartOf: { "@id": abs("/#website") },
              about: personRef,
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: experience.length,
                itemListElement: experience.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: employmentLd(c),
                })),
              },
            },
            {
              "@type": "Person",
              ...personRef,
              jobTitle: currentRole.title,
              worksFor: {
                "@type": "Organization",
                name: currentCompany.name,
                ...(currentCompany.url ? { url: currentCompany.url } : {}),
              },
              alumniOf: employers
                .filter((e) => e.name !== currentCompany.name)
                .map((e) => ({ "@type": "Organization", ...e })),
            },
          ],
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Experience", path: "/experience" },
        ]}
      />
    </>
  )
}

/** One company as a sheet: facts, the chapters there, what was built and with what. */
function Employer({ company: c, index }: { company: Company; index: number }) {
  const { start, end } = spanOf(c)
  const current = !end
  return (
    <Sheet
      id={c.slug}
      index={index}
      label={current ? "current company" : "previous company"}
      title={c.name}
      lede={c.summary}
      meta={
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          {formatMonth(start).toLowerCase()} to{" "}
          {end ? (
            formatMonth(end).toLowerCase()
          ) : (
            <span className="inline-flex items-center gap-1.5 text-brand">
              <span aria-hidden="true" className="size-1.5 bg-brand" />
              now
            </span>
          )}
        </span>
      }
    >
      <FactStrip
        facts={[
          ...(c.url
            ? ([
                [
                  "website",
                  <a
                    key={c.slug}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hit-area underline decoration-border underline-offset-4 hover:decoration-brand"
                  >
                    {c.url.replace(/^https?:\/\/(www\.)?/, "")} ↗
                  </a>,
                ],
              ] as Fact[])
            : []),
          ["kind", c.kind],
          ["where", c.location],
          ["mode", c.mode],
          ["tenure", formatTenure(companyMonths(c))],
          ...(c.roles.length > 1
            ? ([["chapters", String(c.roles.length)]] as Fact[])
            : []),
        ]}
      />

      <ol className="mt-14">
        {c.roles.map((r) => (
          <li
            key={r.start}
            data-reveal
            id={`${c.slug}-${r.start}`}
            className="relative grid scroll-mt-24 gap-x-14 gap-y-6 border-l border-dashed border-border pb-14 pl-6 last:pb-0 sm:pl-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
          >
            <span
              aria-hidden
              className="absolute top-1 -left-[5px] size-[9px] bg-brand"
            />
            <div>
              <p className="font-mono text-xs text-muted-foreground">
                <time dateTime={r.start}>
                  {formatMonth(r.start).toLowerCase()}
                </time>{" "}
                to{" "}
                {r.end ? (
                  <time dateTime={r.end}>
                    {formatMonth(r.end).toLowerCase()}
                  </time>
                ) : (
                  <span className="text-brand">now</span>
                )}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-medium tracking-tight text-balance sm:text-3xl">
                {r.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {r.lede}
              </p>
              <p className="mt-5 font-mono text-xs text-muted-foreground">
                <span className="text-brand">{c.name}</span> /{" "}
                {formatTenure(roleMonths(r))}
              </p>
            </div>
            <ul className="max-w-[68ch] divide-y divide-dashed divide-border">
              {r.body.map((line) => (
                <li
                  key={line}
                  className="py-4 leading-relaxed first:pt-0 last:pb-0"
                >
                  {line}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <CompanyWork company={c} current={current} />
      <figure
        data-reveal
        className="mt-16 border-l-2 border-brand pl-6 sm:pl-8"
      >
        <figcaption className="font-mono text-xs text-muted-foreground">
          what it taught me
        </figcaption>
        <blockquote className="mt-3 font-heading text-xl leading-snug font-medium tracking-tight text-balance sm:text-2xl">
          {c.learned}
        </blockquote>
      </figure>
      <nav
        aria-label={`${c.name} navigation`}
        className="mt-10 flex flex-wrap justify-between gap-4 font-mono text-xs text-muted-foreground"
      >
        <a href="#timeline" className="hit-area hover:text-brand">
          ↑ back to timeline
        </a>
        {experience[index] && (
          <a
            className="hit-area hover:text-brand"
            href={`#${experience[index].slug}`}
          >
            {experience[index].name} ↓
          </a>
        )}
      </nav>
    </Sheet>
  )
}
