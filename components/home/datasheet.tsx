import { Pinout } from "@/components/home/pinout"
import { Sheet } from "@/components/print/sheet"
import { principles, stack } from "@/lib/content/profile"
import { siteConfig } from "@/lib/site"

export function Datasheet({ index }: { index: number }) {
  return (
    <Sheet
      id="stack"
      index={index}
      label="datasheet"
      title="The stack, pin by pin."
      lede="TypeScript end to end, Swift when it belongs on the Mac, and whatever the problem actually needs underneath."
    >
      <Pinout layers={stack} rev={siteConfig.profileUpdatedAt.slice(0, 4)} />
      <ol
        aria-label="Engineering principles"
        className="mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {principles.map((p, i) => (
          <li
            key={p.title}
            data-reveal
            className="border-t border-dashed border-border pt-5"
          >
            <span className="font-mono text-xs text-brand">0{i + 1}</span>
            <h3 className="mt-3 font-medium">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </li>
        ))}
      </ol>
    </Sheet>
  )
}
