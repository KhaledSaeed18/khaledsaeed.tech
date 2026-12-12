"use client"

import { useMemo, useState } from "react"
import { ChipView } from "./chip-view"
import { numberOf, packagePins } from "./chip-art"

type Layer = { layer: string; items: string[] }

export function Pinout({ layers, rev }: { layers: Layer[]; rev: string }) {
  const { pins, groups } = useMemo(() => packagePins(layers), [layers])
  const [selected, pick] = useState(0)
  const [hover, preview] = useState(-1)
  const active = hover === -1 ? selected : hover
  const { group } = pins[selected]
  const first = groups.indexOf(group)
  const layer = layers[group]
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(21rem,1fr)] xl:gap-12">
      <div className="sticky top-16 z-10 min-w-0 bg-background lg:top-24 [@media(max-height:480px)]:static">
        <ChipView
          groups={groups}
          rev={rev}
          selected={active}
          locked={selected}
          onPick={pick}
          onPreview={preview}
          name={pins[active].name}
        />
        <p className="mt-3 hidden flex-wrap justify-between gap-2 font-mono text-xs text-muted-foreground lg:flex">
          <span>drag to rotate · click the lid to lift it</span>
          <span>select a pin to trace it</span>
        </p>
      </div>
      <div className="min-w-0 max-lg:[&_button]:scroll-mt-[calc(34svh+10rem)]">
        <div className="flex justify-between pb-4 font-mono text-xs text-muted-foreground">
          <h3 className="hidden lg:block">pin configuration</h3>
          <span className="lg:hidden">drag or tap lid</span>
          <span>
            {layers.length} layers / {pins.length} pins
          </span>
        </div>
        <div
          role="group"
          aria-label="Stack layers"
          className="grid grid-cols-2 gap-px border border-border bg-border"
        >
          {layers.map((l, i) => {
            const start = groups.indexOf(i)
            return (
              <button
                key={l.layer}
                aria-pressed={i === group}
                onClick={() => {
                  preview(-1)
                  pick(start)
                }}
                className="flex cursor-pointer items-center gap-2 bg-background px-2 py-3 text-left text-sm hover:bg-card focus-visible:z-10 focus-visible:outline-brand aria-pressed:bg-foreground aria-pressed:text-background sm:px-3"
              >
                <span
                  aria-hidden
                  className={i < 6 ? "size-2 bg-brand" : "size-2 bg-teal"}
                />
                {l.layer}
                <span className="ml-auto hidden font-mono text-[10px] opacity-75 min-[390px]:inline">
                  {numberOf(start + 1)}–{numberOf(start + l.items.length)}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-7 flex items-baseline justify-between gap-2 border-b border-dashed border-border pb-3">
          <h4 className="font-heading text-2xl font-medium tracking-tight">
            {layer.layer}
          </h4>
          <span className="font-mono text-xs text-muted-foreground">
            pins {numberOf(first + 1)}–{numberOf(first + layer.items.length)}
          </span>
        </div>
        <ol key={layer.layer} className="grid grid-cols-2 gap-x-4 sm:gap-x-6">
          {layer.items.map((name, i) => {
            const index = first + i
            return (
              <li key={name} className="border-b border-dashed border-border">
                <button
                  className="flex min-h-11 w-full cursor-pointer items-center gap-2 py-2 text-left text-sm hover:text-brand focus-visible:outline-brand aria-pressed:text-brand"
                  aria-pressed={selected === index}
                  onClick={() => pick(index)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") preview(index)
                  }}
                  onMouseLeave={() => preview(-1)}
                  onFocus={() => preview(index)}
                  onBlur={() => preview(-1)}
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {numberOf(index + 1)}
                  </span>
                  {name}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
