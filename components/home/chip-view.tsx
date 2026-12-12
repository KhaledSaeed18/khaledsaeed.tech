"use client"

import { useEffect, useRef, useState } from "react"
import { numberOf } from "./chip-art"
import type { createChip } from "./chip-renderer"

type Model = ReturnType<typeof createChip>
const START = -0.55

export function ChipView({
  groups,
  rev,
  selected,
  locked,
  onPick,
  name,
  onPreview,
}: {
  groups: number[]
  rev: string
  locked: number
  selected: number
  onPick: (i: number) => void
  name: string
  onPreview: (pin: number) => void
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const model = useRef<Model | null>(null)
  const [open, setOpen] = useState(false)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState(false)
  const target = useRef({ yaw: START, selected, open, paused, dragging: false })
  const wake = useRef(() => {})
  const drag = useRef<{
    x: number
    y: number
    yaw: number
    moved: boolean
  } | null>(null)

  // A selection from the pin list brings a hidden bank to the front.
  // Previewing a pin never moves the board under the pointer.
  useEffect(() => {
    const side = Math.floor((locked * 4) / groups.length)
    const to = target.current
    const normal = Math.PI - (side * Math.PI) / 2 + to.yaw
    if (Math.sin(normal) < 0.2) {
      const angle = START + [0, 0, Math.PI / 2, -Math.PI / 2][side]
      to.yaw =
        angle + Math.round((to.yaw - angle) / (2 * Math.PI)) * 2 * Math.PI
      wake.current()
    }
  }, [locked, groups])

  useEffect(() => {
    const to = target.current
    to.open = open
    to.paused = paused
    to.selected = selected
    wake.current()
  }, [open, paused, selected])

  useEffect(() => {
    const canvas = ref.current!
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false,
      disposed = false,
      request = 0,
      last = 0
    let yaw = START,
      spread = 0,
      phase = 0
    function schedule() {
      if (!request && visible && model.current && !document.hidden)
        request = requestAnimationFrame(render)
    }
    function render(time: number) {
      request = 0
      if (!visible || !model.current) return
      const t = target.current
      const dt = Math.min((time - last) / 1000, 0.05)
      const still = media.matches || t.paused
      const moving =
        Math.abs(yaw - t.yaw) > 0.001 ||
        Math.abs(spread - Number(t.open)) > 0.001
      if (!still && !moving && !t.dragging && time - last < 32) {
        schedule()
        return
      }
      last = time
      const smooth = still ? 1 : 1 - Math.exp(-dt * 9)
      yaw += (t.yaw - yaw) * (t.dragging ? 1 : smooth)
      spread += (Number(t.open) - spread) * smooth
      if (!still) phase += dt
      model.current.draw({
        yaw: yaw + (still || t.dragging ? 0 : Math.sin(phase * 0.63) * 0.055),
        open: spread,
        group: groups[t.selected],
        selected: t.selected,
        phase,
        reduced: still,
      })
      if (!still) schedule()
    }
    wake.current = schedule
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      schedule()
    })
    resize.observe(canvas)
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        observer.unobserve(canvas)
        if (model.current) {
          schedule()
          return
        }
        import("./chip-renderer")
          .then(({ createChip }) => {
            if (disposed) return
            model.current = createChip(canvas, groups, rev)
            schedule()
          })
          .catch(() => {
            if (!disposed) setFailed(true)
          })
      },
      { rootMargin: "200px" }
    )
    observer.observe(canvas)
    const viewport = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      schedule()
    })
    viewport.observe(canvas)
    media.addEventListener("change", schedule)
    document.addEventListener("visibilitychange", schedule)
    return () => {
      disposed = true
      model.current = null
      resize.disconnect()
      observer.disconnect()
      viewport.disconnect()
      media.removeEventListener("change", schedule)
      document.removeEventListener("visibilitychange", schedule)
      cancelAnimationFrame(request)
    }
  }, [groups, rev])

  function turn(delta: number) {
    target.current.yaw += delta
    wake.current()
  }
  const control =
    "cursor-pointer px-2 sm:px-3 py-3 text-muted-foreground hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background focus-visible:outline-brand"
  return (
    <div className="min-w-0 self-start border border-border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border font-mono text-xs">
        <div className="flex">
          <button
            className={control}
            onClick={() => setOpen(false)}
            aria-pressed={!open}
          >
            assembled
          </button>
          <button
            className={control}
            onClick={() => setOpen(true)}
            aria-pressed={open}
          >
            exploded
          </button>
        </div>
        <button
          className={control + " motion-reduce:hidden"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "play" : "pause"}
        </button>
      </div>
      <div className="relative">
        <canvas
          ref={ref}
          aria-label={`KS-${groups.length} chip. Drag horizontally or use the arrow keys to rotate. Press Enter to lift or replace the lid. Select a pin from the list to trace it.`}
          tabIndex={0}
          className="block aspect-[1.28] w-full cursor-grab touch-pan-y focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand active:cursor-grabbing max-lg:max-h-[34svh] sm:aspect-[1.46]"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.repeat) setOpen((value) => !value)
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault()
              turn(e.key === "ArrowLeft" ? -0.2 : 0.2)
            }
          }}
          onPointerDown={(e) => {
            if (e.button !== 0 || !e.isPrimary) return
            drag.current = {
              x: e.clientX,
              y: e.clientY,
              yaw: target.current.yaw,
              moved: false,
            }
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (!e.isPrimary) return
            const start = drag.current
            if (!start) {
              if (e.pointerType === "mouse") {
                const hit = model.current?.pick(e.clientX, e.clientY) ?? -1
                e.currentTarget.style.cursor = hit === -1 ? "" : "pointer"
                onPreview(hit === "lid" ? -1 : hit)
              }
              return
            }
            if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4)
              start.moved = true
            if (!start.moved) return
            e.currentTarget.style.cursor = ""
            onPreview(-1)
            target.current.dragging = true
            target.current.yaw =
              start.yaw -
              ((e.clientX - start.x) * 5) / e.currentTarget.clientWidth
            wake.current()
          }}
          onPointerUp={(e) => {
            if (e.isPrimary && drag.current && !drag.current.moved) {
              const i = model.current?.pick(e.clientX, e.clientY) ?? -1
              if (i === "lid") setOpen((value) => !value)
              else if (i >= 0) {
                onPreview(-1)
                onPick(i)
              }
            }
          }}
          onLostPointerCapture={() => {
            drag.current = null
            target.current.dragging = false
            wake.current()
          }}
          onPointerLeave={() => onPreview(-1)}
        />
        {failed && (
          <p className="absolute inset-4 text-sm">
            The chip preview couldn’t load. The pin list is still available.
          </p>
        )}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-between font-mono text-[10px] text-foreground sm:inset-x-5 sm:top-5 sm:text-xs">
          <span className="bg-background/90 px-2 py-1">
            QFP-{groups.length}
          </span>
          <span className="bg-background/90 px-2 py-1">rev {rev}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-1 border-t border-border px-2 font-mono text-[11px] sm:px-3 sm:text-xs">
        <span aria-live="polite" className="flex items-center gap-2 py-2">
          <span className="text-brand">{numberOf(selected + 1)}</span>
          {name}
        </span>
        <div className="flex items-center">
          <button
            className={control}
            aria-label="Rotate left"
            onClick={() => turn(-Math.PI / 4)}
          >
            ←
          </button>
          <button
            className={control}
            onClick={() => {
              target.current.yaw =
                START +
                Math.round((target.current.yaw - START) / (2 * Math.PI)) *
                  2 *
                  Math.PI
              wake.current()
            }}
          >
            reset
          </button>
          <button
            className={control}
            aria-label="Rotate right"
            onClick={() => turn(Math.PI / 4)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}
