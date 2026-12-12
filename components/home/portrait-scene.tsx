"use client"

import { useEffect, useRef, useState } from "react"
import { DitherCharacter } from "@/components/dither-character"
import { CropMarks } from "@/components/print/sheet"
import { paintCoast } from "./coast"

const local = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Beirut",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})
function clock(minutes: number) {
  return [Math.floor(minutes / 60), minutes % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":")
}

export function PortraitScene() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState<number | null>(null)
  const [preview, setPreview] = useState<number | null>(null)
  const minutes = preview ?? live
  useEffect(() => {
    const update = () => {
      const [h, m] = local.format(new Date()).split(":").map(Number)
      setLive(h * 60 + m)
    }
    update()
    const id = setInterval(update, 15000)
    return () => clearInterval(id)
  }, [])
  // Scrubbing updates the print immediately. Keep a single observer and
  // animation clock for the lifetime of the portrait.
  const frame = useRef<ReturnType<typeof paintCoast>>(undefined)
  useEffect(() => {
    if (!ref.current || minutes === null) return
    frame.current = paintCoast(ref.current, minutes)
    frame.current?.(
      matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : performance.now() / 1000
    )
  }, [minutes])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let timer: number | undefined
    function sync() {
      clearInterval(timer)
      if (!visible || document.hidden) return
      if (media.matches) frame.current?.(0)
      else
        timer = window.setInterval(
          () => frame.current?.(performance.now() / 1000),
          100
        )
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(canvas)
    media.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      clearInterval(timer)
      io.disconnect()
      media.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])
  return (
    <figure className="w-full max-w-[min(100%,70svh)] justify-self-center lg:col-span-6">
      <div className="relative isolate aspect-square">
        <canvas
          aria-hidden
          ref={ref}
          width={320}
          height={320}
          className="pointer-events-none absolute inset-0 size-full opacity-85 [image-rendering:pixelated]"
        />
        <DitherCharacter
          className="relative top-[4%] h-[96%] w-full"
          minutes={minutes}
        />
        <CropMarks />
      </div>
      <figcaption className="mt-4 font-mono text-xs">
        <div className="flex items-center justify-between gap-3">
          <span>
            beirut{" "}
            <span className="ml-1 text-muted-foreground tabular-nums">
              {minutes === null ? "--:--" : clock(minutes)}
            </span>
          </span>
          <span className="hidden text-muted-foreground min-[800px]:inline">
            drag to change the time
          </span>
          <button
            type="button"
            className="hit-area flex items-center gap-2 text-muted-foreground hover:text-foreground"
            disabled={preview === null}
            onClick={() => setPreview(null)}
          >
            <span className="size-1.5 bg-brand" />
            {preview === null ? "live" : "return to live"}
          </button>
        </div>
        <label className="relative mt-2 block">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-2 top-2 flex h-4 items-center justify-between"
          >
            {Array.from({ length: 97 }, (_, i) => (
              <span
                key={i}
                className={
                  i % 24 === 0
                    ? "h-4 w-px bg-foreground"
                    : i % 4 === 0
                      ? "h-2.5 w-px bg-muted-foreground"
                      : "h-1 w-px bg-border"
                }
              />
            ))}
          </span>
          <input
            className="relative block h-8 w-full cursor-ew-resize appearance-none bg-transparent focus-visible:outline-brand [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-brand"
            type="range"
            aria-label="Preview Beirut time"
            min={0}
            max={1439}
            step={1}
            aria-valuetext={minutes === null ? undefined : clock(minutes)}
            value={minutes ?? 0}
            onChange={(e) => setPreview(e.target.valueAsNumber)}
          />
          <span
            aria-hidden
            className="flex justify-between text-[10px] text-muted-foreground"
          >
            {["00", "06", "12", "18", "24"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </span>
        </label>
      </figcaption>
    </figure>
  )
}
