import type { Company } from "@/lib/content/experience"

// Group only tools present on this employer's record.
const layers: [string, string[]][] = [
  ["language", ["TypeScript"]],
  ["web", ["Next.js", "React"]],
  ["mobile", ["React Native", "Flutter"]],
  ["desktop", ["Electron"]],
  ["services", ["Node.js", "NestJS", "Express"]],
  ["data", ["PostgreSQL", "MongoDB", "Prisma"]],
  ["delivery", ["Coolify", "Vercel", "AWS", "Render", "GitHub"]],
]

// Small cuts for the different kinds of client work.
const cuts: Record<string, string> = {
  Travel: "M3 20h18M3 11l6 2 10-8 2 2-9 10H6zM10 12 6 6l3-1 5 4",
  Events: "M3 5h18v5l-2 1v2l2 1v5H3v-5l2-1v-2l-2-1zM14 5v2m0 4v2m0 4v2",
  "E-commerce": "M4 8h16v13H4zM9 11V4h6v7",
  Online: "M3 4h18v16H3zM3 9h18M7 13h4v3H7zM15 13h2m-2 3h2",
  AI: "M6 6h12v12H6zM10 10h4v4h-4zM10 3v3m4-3v3m-4 12v3m4-3v3M3 10h3m-3 4h3m12-4h3m-3 4h3",
  Human: "M4 7h16v14H4zM9 7V3h6v4M8 11h3v3H8zM8 17h8",
  Real: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-7h4v7",
  Education: "M2 9l10-5 10 5-10 5zM6 11v6l6 3 6-3v-6M21 10v6",
}

export function CompanyWork({
  company,
  current,
}: {
  company: Company
  current: boolean
}) {
  const grouped = layers.map(([label, tools]) => ({
    label,
    items: company.stack.filter((t) => tools.includes(t)),
  }))
  grouped.push({
    label: "other",
    items: company.stack.filter(
      (t) => !grouped.some((g) => g.items.includes(t))
    ),
  })
  return (
    <div data-reveal className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
      <section>
        <h3 className="mb-5 font-heading text-2xl font-medium tracking-tight">
          {current ? "What I’m building" : "What I built"}
        </h3>
        <ul className="border-t border-dashed border-border">
          {company.domains.map((d) => {
            const split = d.indexOf(": ")
            return (
              <li
                key={d}
                className="flex items-start gap-4 border-b border-dashed border-border py-4"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  className="size-6 shrink-0 text-brand"
                >
                  <path
                    d={
                      cuts[d.split(" ")[0].replace(":", "")] ?? "M4 4h16v16H4z"
                    }
                  />
                </svg>
                <span>
                  {split < 0 ? (
                    d
                  ) : (
                    <>
                      <span className="block font-medium">
                        {d.slice(0, split)}
                      </span>
                      <span className="mt-1 block leading-relaxed text-muted-foreground">
                        {d.slice(split + 2)}
                      </span>
                    </>
                  )}
                </span>
              </li>
            )
          })}
        </ul>
      </section>
      <section>
        <h3 className="mb-5 font-heading text-2xl font-medium tracking-tight">
          Stack at {company.name}
        </h3>
        <dl className="border-t border-dashed border-border">
          {grouped
            .filter((g) => g.items.length)
            .map((g) => (
              <div
                className="grid grid-cols-[5rem_1fr] items-baseline gap-3 border-b border-dashed border-border py-3.5 sm:grid-cols-[7rem_1fr]"
                key={g.label}
              >
                <dt className="font-mono text-xs text-muted-foreground">
                  {g.label}
                </dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
        </dl>
      </section>
    </div>
  )
}
