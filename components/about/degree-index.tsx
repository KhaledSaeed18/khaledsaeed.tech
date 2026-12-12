import { education } from "@/lib/content/education"
import { formatMonth } from "@/lib/format"

/** Analog and digital signals on the two textbook spines. */
function Signal({ digital }: { digital: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 160 100"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          d={
            digital
              ? `M-2 ${i * 4 + 17} h${18 + i * 2} v-24 h30 v30 h${18 + i} v-44 h22 v26 H162`
              : `M-2 ${i * 5 - 10} Q36 ${i * 6 + 68} 80 ${i * 2 + 20} T162 ${i * 6 + 12}`
          }
        />
      ))}
    </svg>
  )
}

export function DegreeIndex() {
  return (
    <nav aria-label="Degree index" className="grid gap-8 lg:grid-cols-2">
      {education.map((e) => {
        const stock = e.current ? "teal" : "terracotta"
        return (
          <div key={e.slug}>
            <a
              href={`#${e.slug}`}
              className="group flex min-h-40 items-stretch focus-visible:outline-brand"
              style={{
                backgroundColor: `var(--stock-${stock})`,
                color: `var(--ink-${stock})`,
              }}
            >
              <span
                aria-hidden
                className="ml-2 w-1.5 shrink-0 border-x border-current/50"
              />
              <span className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-6">
                <span className="font-mono text-xs">
                  {formatMonth(e.start).toLowerCase()} to{" "}
                  {formatMonth(e.end).toLowerCase()}
                </span>
                <span className="font-heading text-5xl font-medium tracking-tight sm:text-6xl">
                  {e.abbr}
                </span>
                <span className="text-sm font-medium group-hover:underline sm:text-base">
                  {e.field} ↓
                </span>
              </span>
              <span className="relative w-[28%] overflow-hidden sm:w-[40%]">
                <Signal digital={!e.current} />
              </span>
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-dashed border-border py-4 font-mono text-xs text-muted-foreground">
              <a
                className="hit-area hover:text-brand"
                href={`#${e.slug}-studies`}
              >
                coursework
              </a>
              {e.honors?.length && (
                <a
                  className="hit-area hover:text-brand"
                  href={`#${e.slug}-honors`}
                >
                  {e.honors.length} honors
                </a>
              )}
              {e.projects.length > 0 && (
                <a
                  className="hit-area hover:text-brand"
                  href={`#${e.slug}-work`}
                >
                  {e.projects.length}{" "}
                  {e.projects.length === 1 ? "project" : "projects"}
                </a>
              )}
            </div>
          </div>
        )
      })}
    </nav>
  )
}
