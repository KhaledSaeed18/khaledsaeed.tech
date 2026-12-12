"use client"

import Link from "next/link"
import { useState } from "react"
import type { Project } from "@/lib/content/projects"
import { cn } from "@/lib/utils"

const colors = ["terracotta", "teal", "bone", "stone"]

/** Both terminal strips divide the same height into equal rows. The SVG
 * uses percentages so the cables hit the centers even on narrow screens. */
export function Wiring({ projects }: { projects: Project[] }) {
  const counts = new Map<string, number>()
  for (const project of projects) {
    for (const tool of new Set(project.stack))
      counts.set(tool, (counts.get(tool) ?? 0) + 1)
  }
  const tools = [...counts]
    .filter(([, count]) => count >= 3)
    .sort((a, b) => b[1] - a[1])
  const [selected, select] = useState<string | null>(null)
  const [hover, preview] = useState<string | null>(null)
  const jobs = projects.filter((p) =>
    selected
      ? p.stack.includes(selected)
      : tools.some(([tool]) => p.stack.includes(tool))
  )
  const middle = (i: number, n: number) => (100 * (i + 0.5)) / n
  const bright = (tool: string, slug: string) =>
    !hover || hover === tool || hover === slug
  return (
    <section aria-label="Shared tools" className="mt-8">
      <p className="text-muted-foreground">
        Follow a tool to the projects that use it. This drawing includes tools
        listed in at least three case studies.
      </p>
      <div className="my-6 flex items-center justify-between gap-2 border-y border-dashed border-border py-3 font-mono text-xs">
        <button
          className="hit-area hover:text-brand disabled:text-muted-foreground"
          disabled={!selected}
          onClick={() => {
            select(null)
            preview(null)
          }}
        >
          {selected ? "× clear filter" : tools.length + " tools"}
        </button>
        <span aria-live="polite">
          {selected && selected + " / "}
          {jobs.length} projects
        </span>
      </div>
      <div
        className="grid grid-cols-[minmax(0,32%)_1fr_minmax(0,40%)] font-mono text-[11px] sm:grid-cols-[13rem_1fr_16rem] sm:text-sm lg:grid-cols-[16rem_1fr_22rem]"
        onMouseLeave={() => preview(null)}
        onBlur={() => preview(null)}
      >
        <div className="grid auto-rows-fr">
          {tools.map(([tool, count], i) => {
            const color = `var(--stock-${colors[i % colors.length]})`
            const on = selected === tool
            return (
              <button
                key={tool}
                aria-pressed={on}
                aria-label={tool + ", " + count + " projects"}
                onClick={() => {
                  select(on ? null : tool)
                  preview(null)
                }}
                onMouseEnter={() => preview(selected ? null : tool)}
                onMouseLeave={() => preview(null)}
                onFocus={() => preview(selected ? null : tool)}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-1 border-b border-dashed border-border text-left hover:text-brand sm:gap-4",
                  on && "text-brand",
                  !on && selected && "text-muted-foreground"
                )}
              >
                <span className="mr-auto [overflow-wrap:anywhere]">{tool}</span>
                <span className="hidden text-xs text-muted-foreground sm:inline">
                  {count}
                </span>
                <span
                  className="size-2 shrink-0"
                  style={{ backgroundColor: color }}
                />
              </button>
            )
          })}
        </div>
        <div className="relative" aria-hidden>
          <svg
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            {tools.flatMap(([tool], i) =>
              jobs.flatMap((p, j) => {
                if (!p.stack.includes(tool) || (selected && tool !== selected))
                  return []
                const a = middle(i, tools.length),
                  b = middle(j, jobs.length)
                return (
                  <path
                    key={tool + p.slug}
                    d={`M0 ${a} C48 ${a} 52 ${b} 100 ${b}`}
                    stroke={`var(--stock-${colors[i % colors.length]})`}
                    strokeWidth={hover || selected ? 2 : 1.4}
                    opacity={bright(tool, p.slug) ? 0.9 : 0.085}
                    vectorEffect="non-scaling-stroke"
                  />
                )
              })
            )}
          </svg>
        </div>
        <div className="grid auto-rows-fr">
          {jobs.map((p) => (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              data-nav-item
              onMouseEnter={() => preview(p.slug)}
              onMouseLeave={() => preview(null)}
              onFocus={() => preview(p.slug)}
              className={cn(
                "flex min-h-11 items-center gap-2 border-b border-dashed border-border hover:text-brand sm:gap-4",
                hover &&
                  hover !== p.slug &&
                  !p.stack.includes(hover) &&
                  "text-muted-foreground"
              )}
            >
              <span className="size-2 shrink-0 bg-current" />
              <span className="[overflow-wrap:anywhere] sm:font-heading sm:text-lg">
                {p.name}
              </span>
              <span className="ml-auto hidden text-xs text-muted-foreground lg:block">
                {p.year}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
