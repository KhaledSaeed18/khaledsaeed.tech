"use client"

import { useEffect, useState } from "react"
import { CopyGlyph } from "@/components/print/glyphs"
import type { SocialLink } from "@/lib/site"

export function CopyProfile({ link }: { link: SocialLink }) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null)
  const email = link.key === "email"
  const value = email ? link.handle : link.href
  useEffect(() => {
    if (!result) return
    const timeout = setTimeout(
      () => setResult(null),
      result === "failed" ? 12000 : 2000
    )
    return () => clearTimeout(timeout)
  }, [result])
  return (
    <div className="relative">
      <button
        type="button"
        aria-label={email ? "Copy email address" : `Copy ${link.label} link`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value)
            setResult("copied")
          } catch {
            setResult("failed")
          }
        }}
        className="group flex h-10 cursor-pointer items-center gap-2 font-mono text-xs text-muted-foreground hover:text-brand focus-visible:outline-brand"
      >
        <CopyGlyph done={result === "copied"} className="size-4" />
        <span aria-live="polite">
          {result === "copied"
            ? "copied"
            : email
              ? "copy address"
              : "copy link"}
        </span>
      </button>
      {result === "failed" && (
        <input
          aria-label="Select and copy manually"
          className="w-full border border-border p-1 font-mono text-xs"
          readOnly
          value={value}
          autoFocus
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  )
}
