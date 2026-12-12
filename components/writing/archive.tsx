"use client"

import Link from "next/link"
import { useState } from "react"
import { Rule, SpecLabel } from "@/components/print/sheet"
import { CoverPlate } from "./cover"
import { formatDate } from "@/lib/format"
import { siteConfig } from "@/lib/site"

type Issue = {
  no: number
  year: number
  slug: string
  date: string
  title: string
  deck: string
  minutes: number
  cover: string | null
  topic: string
  tags: string[]
}

const folio = (n: number) => String(n).padStart(2, "0")

function FrontPage({ issues }: { issues: Issue[] }) {
  const [selected, setSelected] = useState(0)
  const issue = issues[selected]
  return (
    <section aria-label="Front page">
      <div
        role="group"
        aria-label="Preview an issue"
        className="flex gap-px overflow-x-auto"
      >
        {issues.map((entry, i) => (
          <button
            type="button"
            key={entry.slug}
            aria-label={`Preview issue ${entry.no}, ${entry.title}`}
            aria-pressed={selected === i}
            title={entry.title}
            onClick={() => setSelected(i)}
            className="flex min-w-11 flex-1 cursor-pointer items-center justify-center gap-2 border-t-2 border-border bg-foreground/5 py-3 font-mono text-xs text-muted-foreground hover:text-foreground aria-pressed:border-brand aria-pressed:bg-foreground aria-pressed:text-background sm:gap-3"
          >
            <span>
              <span className="hidden sm:inline">no. </span>
              {folio(entry.no)}
            </span>
            <span className="hidden lg:inline">
              {formatDate(entry.date).toLowerCase()}
            </span>
          </button>
        ))}
      </div>
      <div className="relative bg-foreground px-5 py-5 text-background sm:px-9 sm:py-7 lg:px-11">
        <div className="flex items-center justify-between gap-2 border-b-4 border-double border-background pb-3 font-mono text-xs">
          <span className="font-bold tracking-wider uppercase">
            No. {folio(issue.no)}
          </span>
          <span className="hidden sm:block">
            {siteConfig.name} / {siteConfig.location}
          </span>
          <time dateTime={issue.date}>{formatDate(issue.date)}</time>
        </div>
        <div aria-live="polite">
          <Link
            key={issue.slug}
            data-nav-item
            href={`/writing/${issue.slug}`}
            className="group grid items-center gap-6 py-6 fade-in sm:grid-cols-[1fr_30%] sm:gap-8 sm:py-8 lg:gap-14"
          >
            <div>
              <p className="mb-4 flex items-center gap-3 font-mono text-xs">
                <span className="bg-brand px-2 py-1">{issue.topic}</span>
                {issue.minutes} min read
              </p>
              <h2 className="font-heading text-3xl leading-[1.04] font-medium tracking-[-0.045em] text-balance sm:text-4xl lg:text-[clamp(2.5rem,3.6vw,3.5rem)]">
                {issue.title.replace(/ (\d+\b)/g, "\u00a0$1")}
              </h2>
              <p className="mt-5 max-w-prose text-base leading-relaxed text-background/80 lg:text-lg">
                {issue.deck}
              </p>
              <span className="mt-6 inline-block border-b border-background pb-1 font-mono text-sm group-hover:border-brand">
                read article <span aria-hidden="true">↗</span>
              </span>
            </div>
            {issue.cover && (
              <CoverPlate
                src={issue.cover}
                sizes="(min-width: 1280px) 1200px, 95vw"
                className="row-start-1 mx-auto w-32 sm:col-start-2 sm:w-full"
              />
            )}
          </Link>
        </div>
        <div
          aria-hidden="true"
          className="flex items-center gap-3 border-t border-background pt-3"
        >
          <span className="size-2 bg-background" />
          <span className="size-2 bg-brand" />
          <span className="size-2 bg-(--stock-teal)" />
          <span className="ml-auto h-3 w-24 bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_3px,currentColor_3px_6px,transparent_6px_8px,currentColor_8px_10px,transparent_10px_13px)]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-1 -bottom-1 h-[3px] bg-(--stock-stone)"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-2 -bottom-2 h-[3px] bg-(--stock-stone)/60"
        />
      </div>
    </section>
  )
}

export function WritingArchive({ issues }: { issues: Issue[] }) {
  const [topic, filter] = useState("")
  // Keep each issue's primary subject and tags that connect multiple pieces.
  const topics = [
    ...new Set(
      issues.flatMap((i) => [
        i.topic,
        ...i.tags.filter((t) =>
          issues.some((other) => other !== i && other.tags.includes(t))
        ),
      ])
    ),
  ]
  const matches = issues.filter(
    (i) => !topic || i.topic === topic || i.tags.includes(topic)
  )
  const years = [...new Set(matches.map((i) => i.year))]
  return (
    <>
      <FrontPage issues={issues} />
      <section
        id="archive"
        aria-label="Publication timeline"
        className="mt-24 scroll-mt-24"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <SpecLabel>archive</SpecLabel>
          <p
            aria-live="polite"
            className="font-mono text-xs text-muted-foreground"
          >
            {matches.length} {matches.length === 1 ? "issue" : "issues"} /{" "}
            {matches.reduce((sum, i) => sum + i.minutes, 0)} min
          </p>
        </div>
        <Rule className="mt-3" />
        <div
          role="group"
          aria-label="Filter by topic"
          className="mt-6 flex flex-wrap gap-2"
        >
          {["", ...topics].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => filter(t)}
              className="cursor-pointer border border-border px-3 py-2.5 font-mono text-xs text-muted-foreground hover:border-foreground hover:text-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {t || "all topics"}
            </button>
          ))}
        </div>
        <div key={topic} className="mt-10 fade-in">
          {years.map((year) => (
            <section
              key={year}
              aria-label={String(year)}
              className="grid gap-4 md:grid-cols-[8rem_1fr] lg:grid-cols-[12rem_1fr]"
            >
              <h2 className="font-heading text-4xl font-medium tracking-tight text-muted-foreground md:pt-6 lg:text-5xl">
                {year}
              </h2>
              <ol className="border-l border-dashed border-border pl-5 sm:pl-9">
                {matches
                  .filter((i) => i.year === year)
                  .map((i) => (
                    <li
                      key={i.slug}
                      className="relative border-b border-dashed border-border last:border-b-0"
                    >
                      <Link
                        data-nav-item
                        href={`/writing/${i.slug}`}
                        className="group block py-7"
                      >
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[25px] size-2 bg-brand sm:-left-[41px]"
                          />
                          <time dateTime={i.date}>{formatDate(i.date)}</time>
                          <span className="text-brand">no. {folio(i.no)}</span>
                          <span>{i.minutes} min read</span>
                        </div>
                        <div className="mt-4 flex items-start gap-4 sm:gap-8">
                          <div className="flex-1">
                            <h3 className="font-heading text-xl leading-tight font-medium tracking-tight text-balance group-hover:text-brand sm:text-3xl">
                              {i.title.replace(/ (\d+\b)/g, "\u00a0$1")}
                            </h3>
                            <p className="mt-3 hidden max-w-3xl leading-relaxed text-muted-foreground sm:block">
                              {i.deck}
                            </p>
                          </div>
                          {i.cover && (
                            <CoverPlate
                              src={i.cover}
                              className="w-14 shrink-0 sm:w-24 lg:w-28"
                            />
                          )}
                        </div>
                        <p className="mt-3 leading-relaxed text-muted-foreground sm:hidden">
                          {i.deck}
                        </p>
                        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
                          {i.tags.map((tag) => (
                            <span
                              key={tag}
                              className={topic === tag ? "text-brand" : ""}
                            >
                              #{tag}
                            </span>
                          ))}
                        </p>
                      </Link>
                    </li>
                  ))}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </>
  )
}
