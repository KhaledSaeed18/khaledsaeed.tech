"use client"

import Image from "next/image"
import Link from "next/link"
import { LocalTime } from "@/components/contact/local-time"
import { siteConfig } from "@/lib/site"

export function ProfileCard() {
  return (
    <aside
      aria-label="Contact and résumé"
      className="w-full max-w-[27rem] self-start lg:sticky lg:top-24"
    >
      <div className="bg-[var(--stock-bone)] p-3 text-[var(--ink-bone)]">
        <div className="relative isolate aspect-[3/2] overflow-hidden bg-[var(--ink-bone)] min-[430px]:min-h-64">
          <svg
            aria-hidden
            viewBox="0 0 360 240"
            className="absolute inset-0 size-full text-brand"
            fill="none"
            stroke="currentColor"
          >
            {Array.from({ length: 46 }, (_, i) => (
              <path
                key={i}
                d={`M-2 ${24 + i * 6} Q90 ${-64 + i * 10} 180 ${100 + i * 4} T362 ${i * 7 - 30}`}
                strokeWidth={1 + i * 0.045}
              />
            ))}
          </svg>
          <span
            aria-hidden
            className="absolute inset-x-[21%] inset-y-0 bg-[var(--ink-bone)]"
          />
          <Image
            src="/character.png"
            alt=""
            width={374}
            height={423}
            unoptimized
            className="absolute top-0 left-1/2 w-[187px] max-w-none -translate-x-[53%] min-[430px]:w-[374px]"
          />
        </div>
        <div className="flex flex-wrap items-end justify-between gap-2 px-2 pt-5 pb-3">
          <div>
            <p className="font-heading text-3xl font-medium tracking-tight">
              {siteConfig.name}
            </p>
            <p className="mt-1 font-mono text-xs">
              {siteConfig.role.toLowerCase()}
            </p>
          </div>
          <span aria-hidden className="flex h-10 items-stretch gap-[2px]">
            {Array.from(siteConfig.username, (ch, i) => (
              <span
                key={i}
                className="bg-current"
                style={{ width: 1 + (ch.charCodeAt(0) % 4) }}
              />
            ))}
          </span>
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t border-dashed border-current/40 px-2 pt-3 pb-1 font-mono text-[11px]">
          <span>{siteConfig.username}</span>
          <LocalTime />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
        <button
          className="cursor-pointer bg-foreground py-3 text-background hover:bg-brand"
          onClick={() => window.print()}
        >
          print résumé
        </button>
        <Link
          className="border border-border py-3 text-center hover:border-brand"
          href="/contact"
        >
          contact me →
        </Link>
      </div>
    </aside>
  )
}
