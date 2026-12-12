"use client"

import Link from "next/link"
import * as React from "react"

import { DitherObject } from "@/components/print/dither-object"
import { Drawers } from "@/components/print/drawers"
import { Wiring } from "./wiring"
import { ProjectCard } from "@/components/work/project-card"
import type { Project, ProjectGroup } from "@/lib/content/projects"
import { cn } from "@/lib/utils"

type Group = { key: ProjectGroup; title: string; blurb: string }

/**
 * The work page as a print shop's job book: drawer tabs to filter by group,
 * a ledger with one row per project, and on large screens a sticky proof of
 * the hovered or focused project printed on its card stock. With every
 * drawer open the ledger is set in two runs: the selected work first, at
 * full size, then everything else in a quieter setting.
 */
export function WorkLedger({
  projects,
  groups,
}: {
  projects: Project[]
  groups: Group[]
}) {
  const [wired, setWired] = React.useState(false)
  const [drawer, setDrawer] = React.useState<ProjectGroup | "all">("all")
  const [active, setActive] = React.useState(projects[0].slug)
  const [printing, setPrinting] = React.useState(false)

  // job numbers stay fixed whichever drawer is open
  const number = new Map(projects.map((p, i) => [p.slug, i + 1]))
  const rows =
    drawer === "all" ? projects : projects.filter((p) => p.group === drawer)
  const open = groups.find((g) => g.key === drawer)
  const proof = projects.find((p) => p.slug === active) ?? rows[0]
  // the two runs of the full ledger; a single drawer is short enough to be one
  const tiered = drawer === "all" && projects.some((p) => p.featured)
  const lead = tiered ? rows.filter((p) => p.featured) : rows
  const rest = tiered ? rows.filter((p) => !p.featured) : []

  const show = (slug: string) => {
    if (slug === active) return
    setActive(slug)
    setPrinting(true)
  }

  const pick = (d: ProjectGroup | "all") => {
    setDrawer(d)
    const first =
      d === "all"
        ? (projects.find((p) => p.featured) ?? projects[0])
        : projects.find((p) => p.group === d)
    if (first) show(first.slug)
  }

  const row = (p: Project, i: number, quiet = false) => {
    const on = p.slug === proof.slug
    return (
      <li
        key={p.slug}
        style={{ "--i": i } as React.CSSProperties}
        className="rise-in border-b border-dashed border-border"
      >
        <Link
          data-nav-item
          href={`/work/${p.slug}`}
          onMouseEnter={() => show(p.slug)}
          onFocus={() => show(p.slug)}
          className={cn(
            "group grid grid-cols-[4rem_1fr_auto] items-center gap-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:grid-cols-[3rem_1fr_12.5rem_4rem]",
            quiet ? "py-3.5 sm:py-4" : "py-4 sm:py-5"
          )}
        >
          {/* job number on wide screens, a stock thumbnail on phones */}
          <span
            className={cn(
              "hidden font-mono text-xs tabular-nums transition-colors sm:block",
              on ? "text-brand" : "text-muted-foreground"
            )}
          >
            {String(number.get(p.slug)).padStart(2, "0")}
          </span>
          <span
            aria-hidden="true"
            className="[container-type:size] flex size-16 items-center justify-center sm:hidden"
            style={{ backgroundColor: `var(--stock-${p.stock})` }}
          >
            <DitherObject kind={p.object} stock={p.stock} dot={0.5} />
          </span>

          <span className="min-w-0">
            <span
              className={cn(
                "block font-heading font-medium tracking-tight transition-colors",
                quiet ? "text-lg sm:text-xl" : "text-xl sm:text-2xl",
                on
                  ? "text-foreground"
                  : "text-muted-foreground group-hover:text-foreground"
              )}
            >
              {p.name}
            </span>
            <span
              className={cn(
                "mt-1 block text-sm leading-relaxed text-muted-foreground",
                (quiet || !tiered) && "sm:line-clamp-1"
              )}
            >
              {p.tagline}
            </span>
            <span className="mt-1.5 block font-mono text-xs text-muted-foreground sm:hidden">
              {p.kind.toLowerCase()}
            </span>
          </span>

          <span className="hidden items-center gap-2 font-mono text-xs text-muted-foreground sm:flex">
            <span
              aria-hidden="true"
              className="size-2 shrink-0"
              style={{ backgroundColor: `var(--stock-${p.stock})` }}
            />
            <span className="truncate">{p.kind.toLowerCase()}</span>
          </span>
          <span className="self-start pt-1.5 text-right font-mono text-xs text-muted-foreground tabular-nums sm:self-center sm:pt-0">
            {p.year}
          </span>
        </Link>
      </li>
    )
  }

  return (
    <div>
      <div className="mb-7 inline-flex border border-border font-mono text-xs">
        {["ledger", "wiring diagram"].map((name, i) => (
          <button
            key={name}
            aria-pressed={wired === Boolean(i)}
            className="cursor-pointer px-3 py-3 text-muted-foreground hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            onClick={() => setWired(Boolean(i))}
          >
            {name}
          </button>
        ))}
      </div>
      {wired ? (
        <Wiring projects={projects} />
      ) : (
        <>
          <Drawers
            label="Filter projects"
            value={drawer}
            onChange={pick}
            drawers={[
              { key: "all" as const, title: "all", count: projects.length },
              ...groups.map((g) => ({
                key: g.key,
                title: g.title.toLowerCase(),
                count: projects.filter((p) => p.group === g.key).length,
              })),
            ]}
          />
          <p className="mt-5 min-h-[1.5em] text-muted-foreground">
            {open ? (
              open.blurb
            ) : (
              <>
                The selected work first, then everything else in the order it
                went to press.
                <span className="hidden lg:inline">
                  {" "}
                  Hover a job to pull its proof.
                </span>
              </>
            )}
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* ledger */}
            <div className="lg:col-span-8">
              <div
                aria-hidden="true"
                className="hidden grid-cols-[3rem_1fr_12.5rem_4rem] gap-4 border-y border-dashed border-border py-2.5 font-mono text-xs text-muted-foreground sm:grid"
              >
                <span>job</span>
                <span>project</span>
                <span>kind</span>
                <span className="text-right">year</span>
              </div>
              <ol
                key={drawer}
                className="border-t border-dashed border-border sm:border-t-0"
              >
                {lead.map((p, i) => row(p, i))}
              </ol>
              {rest.length > 0 && (
                <>
                  <p className="mt-14 flex items-baseline justify-between gap-4 border-b border-dashed border-border pb-2.5 font-mono text-xs text-muted-foreground">
                    <span>also built</span>
                    <span className="tabular-nums">{rest.length} more</span>
                  </p>
                  <ol>{rest.map((p, i) => row(p, lead.length + i, true))}</ol>
                </>
              )}
            </div>

            {/* proof */}
            <aside aria-hidden="true" className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24">
                <p className="mb-3 flex justify-between font-mono text-xs text-muted-foreground">
                  <span>proof</span>
                  <span className="tabular-nums">
                    job {String(number.get(proof.slug)).padStart(2, "0")}
                  </span>
                </p>
                <div
                  key={proof.slug}
                  className={cn(printing && "fade-in")}
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget) setPrinting(false)
                  }}
                >
                  <ProjectCard
                    project={proof}
                    index={number.get(proof.slug) ?? 1}
                    still
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {proof.tagline}
                </p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {proof.stack.slice(0, 4).join(", ").toLowerCase()}
                </p>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  )
}
