import type { CSSProperties } from "react"
import {
  chaptersOfRun,
  formatTenure,
  inkOf,
  monthsOfRun,
  roleMonths,
} from "@/lib/content/experience"
import { formatMonth } from "@/lib/format"

export function RunStrip() {
  const months = monthsOfRun()
  const chapters = chaptersOfRun()
  const columns = {
    gridTemplateColumns: `repeat(${months.length}, minmax(0,1fr))`,
  }
  const row =
    "grid items-center gap-x-8 gap-y-3 md:grid-cols-[17rem_minmax(0,1fr)_1.25rem] lg:grid-cols-[21rem_minmax(0,1fr)_1.25rem]"
  return (
    <nav aria-label="Jump to a role">
      <div
        aria-hidden
        className={row + " mb-3 font-mono text-xs text-muted-foreground"}
      >
        <span className="hidden md:block">jump to a role</span>
        <span className="grid gap-0.5" style={columns}>
          {months.map(({ m, month, year }, i) => (
            <span className="relative h-4" key={m}>
              {(i === 0 || month === 0) && (
                <span
                  className={
                    i === months.length - 1
                      ? "absolute right-0"
                      : "absolute left-0"
                  }
                >
                  {year}
                </span>
              )}
            </span>
          ))}
        </span>
      </div>
      <ol className="border-t border-dashed border-border">
        {chapters.map(({ company, role }, i) => {
          const current = !role.end
          return (
            <li
              key={role.start}
              className="border-b border-dashed border-border"
            >
              <a
                href={`#${company.slug}-${role.start}`}
                className={row + " group py-5 focus-visible:outline-brand"}
              >
                <span className="flex items-center justify-between gap-2">
                  <span>
                    <span className="block font-heading text-xl font-medium tracking-tight group-hover:text-brand group-focus-visible:text-brand lg:text-2xl">
                      {role.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {company.name}
                    </span>
                  </span>
                  <span className="text-brand md:hidden" aria-hidden>
                    ↓
                  </span>
                </span>
                <span>
                  <span className="grid gap-0.5" style={columns} aria-hidden>
                    {months.map(({ m, chapter }) => (
                      <span
                        key={m}
                        className={
                          chapter === i
                            ? `dither-tone h-6 group-hover:text-brand group-focus-visible:text-brand sm:h-8 ${current ? "text-brand" : "text-foreground"}`
                            : "h-6 bg-foreground/[0.045] sm:h-8"
                        }
                        style={
                          {
                            "--tone": `var(--dither-${inkOf(i)})`,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </span>
                  <span className="mt-2 flex flex-wrap justify-between gap-x-3 font-mono text-xs text-muted-foreground tabular-nums">
                    <span>
                      {formatMonth(role.start).toLowerCase()} to{" "}
                      {role.end ? (
                        formatMonth(role.end).toLowerCase()
                      ) : (
                        <span className="text-brand">now</span>
                      )}
                    </span>
                    <span>{formatTenure(roleMonths(role))}</span>
                  </span>
                </span>
                <span
                  aria-hidden
                  className="hidden text-xl text-muted-foreground group-hover:text-brand md:block"
                >
                  ↓
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
