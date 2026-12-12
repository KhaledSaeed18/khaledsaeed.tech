import type { CSSProperties } from "react"
import { LinkIcon } from "@/components/social-links"
import type { SocialLink } from "@/lib/site"

const stocks = [
  "terracotta",
  "bone",
  "teal",
  "stone",
  "bone",
  "teal",
  "stone",
  "terracotta",
]

// Three ridgelines, sampled on a square lattice. Shifting the phase gives
// each destination its own view without changing the printing screen.
function ridge(index: number, layer: number) {
  const points = Array.from({ length: 81 }, (_, x) => {
    const phase = index * 2.3 + layer * 4
    const rise =
      Math.sin(x * 0.12 + phase) * 4 +
      Math.sin(x * 0.31 + phase) * 1.8 +
      Math.sin(x * 0.81 + phase)
    const y = Math.round(27 + layer * 4 + rise - Math.abs(x - 40) * 0.17)
    return `H${x}V${y}`
  })
  return `M0 40${points.join("")}H80V40Z`
}

export function ProfileStamp({
  link,
  index,
}: {
  link: SocialLink
  index: number
}) {
  const stock = stocks[index % stocks.length]
  return (
    <span aria-hidden className="stamp block bg-foreground p-1.5 sm:p-2">
      <span
        className="relative grid aspect-[2/1] place-items-center overflow-hidden"
        style={{
          backgroundColor: `var(--stock-${stock})`,
          color: `var(--ink-${stock})`,
        }}
      >
        <span
          className="absolute inset-0"
          style={{
            backgroundImage: "var(--dither-1)",
            backgroundSize: "8px 8px",
            opacity: 0.22,
          }}
        />
        {[0, 1, 2].map((layer) => (
          <span
            key={layer}
            className="dither-tone absolute inset-0"
            style={
              {
                backgroundColor: "transparent",
                "--tone": `var(--dither-${[4, 9, 16][layer]})`,
                "--dither-tile": "6px",
              } as CSSProperties
            }
          >
            <svg
              viewBox="0 0 80 40"
              preserveAspectRatio="none"
              className="size-full"
              fill="currentColor"
            >
              <path d={ridge(index, layer)} />
            </svg>
          </span>
        ))}
        <span className="absolute top-2 left-2 font-mono text-[10px] sm:text-xs">
          LB
        </span>
        <span className="absolute top-2 right-2 font-mono text-[10px] sm:text-xs">
          {String(index + 1).padStart(2, "0")}
        </span>
        <LinkIcon
          link={link}
          className="relative size-[40%] -translate-y-[35%]"
        />
      </span>
    </span>
  )
}
