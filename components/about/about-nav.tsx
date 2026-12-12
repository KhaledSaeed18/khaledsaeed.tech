import Link from "next/link"
import { subPages } from "@/lib/site"

export function AboutNav({ current }: { current: string }) {
  return (
    <nav
      aria-label="About pages"
      className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-dashed border-border font-mono text-[11px] sm:gap-x-8 sm:text-xs"
    >
      {[
        { href: "/about", label: "profile" },
        ...(subPages["/about"] ?? []),
      ].map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={current === href ? "page" : undefined}
          className="border-b-2 border-transparent py-3 text-muted-foreground hover:text-foreground aria-[current=page]:border-brand aria-[current=page]:text-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
