import Link from "next/link"

import { Sheet } from "@/components/print/sheet"
import { SheetLink } from "@/components/print/sheet-link"
import { issuerCounts } from "@/components/about/certificate-shelf"
import { certifications } from "@/lib/content/certifications"
import { education } from "@/lib/content/education"
import { formatMonth, yearOf } from "@/lib/format"

/** How many issuers the directory names before "and N more". */
const ISSUERS_SHOWN = 4

/**
 * Education and certifications on the home page: the degrees as a short
 * transcript, the issuers behind most certificates, and the way into both
 * records. The certificates themselves, as a deck of printed cards and a
 * full ledger, are on /about/certifications.
 */
export function Credentials({ index }: { index: number }) {
  const all = issuerCounts()
  const issuers = all.length
  const topIssuers = all.slice(0, ISSUERS_SHOWN)

  return (
    <Sheet
      id="credentials"
      index={index}
      label="credentials"
      title="Schooled, then self-taught."
      lede="Computer engineering at the Lebanese International University, and a steady run of courses alongside it."
      meta={
        <Link
          href="/about"
          className="hit-area transition-colors hover:text-foreground"
        >
          about
        </Link>
      }
    >
      {/* folio line */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-dashed border-border py-2.5 font-mono text-xs text-muted-foreground">
        <span>{education.length} degrees</span>
        <span>{certifications.length} certificates</span>
        <span>{issuers} issuers</span>
        <span className="hidden sm:inline">
          since {formatMonth(certifications.at(-1)!.issued).toLowerCase()}
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* transcript */}
        <section
          aria-labelledby="degrees"
          data-reveal
          className="py-8 lg:col-span-7 lg:py-10 lg:pr-10"
        >
          <h3
            id="degrees"
            className="font-mono text-xs font-normal text-muted-foreground"
          >
            degrees
          </h3>
          <ol className="mt-6 border-t border-dashed border-border">
            {education.map((e, i) => (
              <li key={e.slug} className="border-b border-dashed border-border">
                <Link
                  href={`/about/education#${e.slug}`}
                  className="group grid grid-cols-[2.25rem_minmax(0,1fr)] py-5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="pt-0.5 font-mono text-xs text-brand tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      {yearOf(e.start)} to {yearOf(e.end)}
                      {e.current && (
                        <span className="inline-flex items-center gap-1.5 text-brand">
                          <span
                            aria-hidden="true"
                            className="size-1.5 bg-brand"
                          />
                          now
                        </span>
                      )}
                    </span>
                    <span className="mt-2 block font-heading text-2xl font-medium tracking-tight transition-colors group-hover:text-brand">
                      {e.degree}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {e.field}, {e.school}
                    </span>
                    {e.honors?.map((h) => (
                      <span
                        key={h.title}
                        className="mt-2 block font-mono text-xs text-brand"
                      >
                        {h.title.toLowerCase()}
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* who signed the certificates */}
        <section
          aria-labelledby="issuers"
          data-reveal
          className="pb-8 lg:col-span-5 lg:rule-v lg:py-10 lg:pl-10"
        >
          <h3
            id="issuers"
            className="font-mono text-xs font-normal text-muted-foreground"
          >
            certificates, most from
          </h3>
          <ul aria-labelledby="issuers" className="mt-6 space-y-2.5">
            {topIssuers.map(([name, count]) => (
              <li key={name} className="flex items-baseline gap-3 text-sm">
                <span>{name}</span>
                {/* leader dots, like a printed directory */}
                <span
                  aria-hidden="true"
                  className="min-w-6 flex-1 translate-y-[-0.3em] self-end border-b border-dotted border-muted-foreground/40"
                />
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {count}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            and {issuers - topIssuers.length} more
          </p>
        </section>
      </div>

      <nav
        aria-label="Education and certifications"
        data-reveal
        className="mt-4 grid gap-4 sm:grid-cols-2"
      >
        <SheetLink
          href="/about/education"
          eyebrow={`${education.length} degrees`}
          title="Education"
        />
        <SheetLink
          href="/about/certifications"
          eyebrow={`${certifications.length} certificates`}
          title="Certifications"
          alignEnd
        />
      </nav>
    </Sheet>
  )
}
