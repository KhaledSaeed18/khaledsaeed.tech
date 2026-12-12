"use client"

import Image from "next/image"
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
} from "react"
import { buildProgram, headInverse } from "@/components/dither-character"
import { packagePins } from "@/components/home/chip-art"
import { createChip, packageGeometry } from "@/components/home/chip-renderer"
import { bayer, paintCoast, coastLight } from "@/components/home/coast"
import { CropMarks } from "@/components/print/sheet"
import { stack } from "@/lib/content/profile"
import { siteConfig } from "@/lib/site"
import styles from "./engineering.module.css"

const { pins, groups } = packagePins(stack)
const radians = (degrees: number) => (degrees * Math.PI) / 180

function Control({
  label,
  value,
  min = 0,
  max = 100,
  readout,
  change,
}: {
  label: string
  value: number
  min?: number
  max?: number
  readout: string
  change: (n: number) => void
}) {
  return (
    <label className="block font-mono text-xs">
      <span className="flex justify-between gap-2">
        {label}
        <span className="text-brand">{readout}</span>
      </span>
      <input
        type="range"
        className={styles.slider}
        aria-label={label}
        aria-valuetext={readout}
        min={min}
        max={max}
        value={value}
        onChange={(e) => change(e.currentTarget.valueAsNumber)}
      />
    </label>
  )
}

function Experiment({
  preview,
  source,
  title,
  text,
  code,
  children,
}: {
  preview: ReactNode
  source: string
  title: string
  text: string
  code: string
  children: ReactNode
}) {
  return (
    <div className="grid fade-in lg:grid-cols-[1.5fr_1fr]">
      <div className="relative grid h-[min(80vw,40svh)] min-h-52 place-items-center overflow-hidden border-b border-border bg-black/20 lg:h-auto lg:min-h-[min(58svh,35rem)] lg:border-r lg:border-b-0">
        <div className="absolute inset-0 flex items-center justify-center">
          {preview}
        </div>
        <CropMarks className="inset-3" />
      </div>
      <div className="flex min-w-0 flex-col p-5 sm:p-8">
        <h2 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {text}
        </p>
        <div className="space-y-2 border-dashed border-border max-lg:order-first max-lg:mb-4 lg:mt-6 lg:border-t lg:pt-5">
          {children}
        </div>
        <div className="mt-3 border-t border-dashed border-border pt-4 font-mono text-xs">
          <p className="text-muted-foreground">{source}</p>
          <pre className="mt-2 leading-relaxed whitespace-pre-wrap text-(--stock-teal)">
            {code}
          </pre>
        </div>
      </div>
    </div>
  )
}

// Render the same camera twice, clipping each pass at the comparison line.
function Portrait() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [split, setSplit] = useState(50)
  function moveDivider(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    setSplit(
      Math.min(
        100,
        Math.max(0, Math.round((100 * (e.clientX - rect.left)) / rect.width))
      )
    )
  }
  const [yaw, turn] = useState(-10)
  const [smile, grin] = useState(45)
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading"
  )
  const draw = useRef<(split: number, yaw: number, smile: number) => void>(
    () => {}
  )
  useEffect(() => {
    const el = canvas.current!
    let disposed = false
    const gl = el.getContext("webgl2", {
      antialias: false,
      depth: false,
      premultipliedAlpha: false,
    })
    const lost = () => setStatus("fallback")
    el.addEventListener("webglcontextlost", lost)
    const program = gl ? buildProgram(gl) : Promise.resolve(null)
    program.then((p) => {
      if (disposed || !gl || !p) {
        if (!disposed) setStatus("fallback")
        return
      }
      const { u } = p
      gl.uniform2f(u.u_res, el.width, el.height)
      gl.uniform3f(u.u_arm, 0.4, -0.45, 1)
      gl.uniform1f(u.u_intro, 1)
      gl.uniform1f(u.u_glint, -9)
      gl.uniform1i(u.u_quality, 2)
      gl.enable(gl.SCISSOR_TEST)
      draw.current = (split, yaw, smile) => {
        gl.uniformMatrix3fv(
          u.u_headInv,
          false,
          headInverse(new Float32Array(9), radians(yaw), 0, 0)
        )
        gl.uniform1f(u.u_smile, smile / 100)
        const x = Math.round((el.width * split) / 100)
        gl.scissor(0, 0, x, el.height)
        gl.uniform1i(u.u_mode, 2)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.scissor(x, 0, el.width - x, el.height)
        gl.uniform1i(u.u_mode, 3)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }
      setStatus("ready")
    })
    return () => {
      el.removeEventListener("webglcontextlost", lost)
      disposed = true
      program.then((p) => {
        if (p) gl?.deleteProgram(p.program)
      })
    }
  }, [])
  useEffect(() => {
    if (status === "ready") draw.current(split, yaw, smile)
  }, [status, split, yaw, smile])
  return (
    <Experiment
      title="Character shader"
      source="dither-character.tsx"
      text="A ray travels from the camera until it reaches the face. Lighting gives each pixel a shade of gray. Slide the divider to see how a repeating threshold turns those shades into dots."
      code={`yaw = ${radians(yaw).toFixed(2)} rad\nu_smile = ${(smile / 100).toFixed(2)}\nbit = step(bay, lum)`}
      preview={
        status === "fallback" ? (
          <Image
            src="/character.png"
            alt="Still portrait"
            width={374}
            height={423}
            className="size-full object-contain"
          />
        ) : (
          <div
            className="relative aspect-square h-full max-w-full cursor-ew-resize touch-pan-y select-none"
            onPointerDown={(e) => {
              if (e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              moveDivider(e)
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId)) moveDivider(e)
            }}
          >
            <canvas
              className="size-full [image-rendering:pixelated]"
              ref={canvas}
              width={256}
              height={256}
            />
            {status === "loading" ? (
              <p className="absolute inset-0 grid place-items-center font-mono text-xs">
                compiling shader…
              </p>
            ) : (
              <>
                <div
                  aria-hidden
                  className="absolute inset-y-0 w-px bg-brand after:absolute after:top-1/2 after:-left-1.5 after:h-7 after:w-3 after:border-x-4 after:border-brand after:bg-background"
                  style={{ left: split + "%" }}
                />
                <div className="absolute inset-x-5 top-5 flex justify-between font-mono text-xs">
                  <span className="bg-background px-2 py-1">
                    {split > 0 ? "shaded" : ""}
                  </span>
                  <span className="bg-background px-2 py-1">
                    {split < 100 ? "1-bit" : ""}
                  </span>
                </div>
              </>
            )}
          </div>
        )
      }
    >
      {status === "fallback" ? (
        <p className="text-sm">
          Showing the still portrait because WebGL 2 is unavailable.
        </p>
      ) : (
        <>
          <Control
            label="Shaded area"
            value={split}
            readout={split + "%"}
            change={setSplit}
          />
          <Control
            label="Head rotation"
            min={-45}
            max={45}
            value={yaw}
            readout={yaw + "°"}
            change={turn}
          />
          <Control
            label="Smile"
            value={smile}
            readout={smile + "%"}
            change={grin}
          />
        </>
      )}
    </Experiment>
  )
}

function Chip() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<ReturnType<typeof createChip> | null>(null)
  const [yaw, rotate] = useState(-22)
  const [lift, separate] = useState(100)
  const [pin, pick] = useState(1)
  const active = pins[pin - 1]
  const { pitch, die, cap } = packageGeometry(lift / 100)
  useEffect(() => {
    const el = canvas.current!
    renderer.current ??= createChip(
      el,
      groups,
      siteConfig.profileUpdatedAt.slice(0, 4)
    )
    renderer.current.draw({
      yaw: radians(yaw),
      open: lift / 100,
      selected: pin - 1,
      group: active.group,
      phase: 0,
      reduced: true,
    })
  }, [lift, yaw, pin, active.group])
  return (
    <Experiment
      title={`KS-${groups.length} package`}
      source="chip-renderer.ts"
      text="Canvas 2D draws the board, silicon and lid on separate planes. The projection flattens depth into screen coordinates. Raise the lid to expose the bond wires, then trace a pin to its layer."
      code={`pitch = ${pitch.toFixed(3)}\ndie.z = ${die.toFixed(1)}\nlid.z = ${cap.toFixed(1)}\n${stack[active.group].layer} / ${active.name}`}
      preview={
        <canvas
          ref={canvas}
          width={1370}
          height={1136}
          className="max-h-full max-w-full object-contain"
        />
      }
    >
      <Control
        label="Separation"
        value={lift}
        readout={lift + "%"}
        change={separate}
      />
      <Control
        label="Rotation"
        min={-180}
        max={180}
        value={yaw}
        readout={yaw + "°"}
        change={rotate}
      />
      <Control
        label="Pin"
        min={1}
        max={pins.length}
        value={pin}
        readout={pin + " / " + active.name}
        change={pick}
      />
    </Experiment>
  )
}

function Coast() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [time, setTime] = useState(1050)
  const [phase, setPhase] = useState(0)
  const frame = useRef<ReturnType<typeof paintCoast>>(undefined)
  useEffect(() => {
    frame.current = paintCoast(canvas.current!, time)
  }, [time])
  useEffect(() => {
    frame.current?.(phase / 10)
  }, [time, phase])
  const { altitude, sunY, sunlight, horizon, size } = coastLight(time)
  return (
    <Experiment
      title="Beirut coastline"
      source="coast.ts"
      text="The skyline starts from the same random seed every time. Beirut time sets the light and the position of the sun or moon. Scrub the water clock to shift each reflected row while the buildings stay still."
      code={`${size} × ${size} cells / 4 inks\naltitude = ${altitude.toFixed(3)}\n${sunlight ? "sun" : "moon"}.y = ${sunY}\nhorizon = ${horizon}`}
      preview={
        <canvas
          ref={canvas}
          width={size}
          height={size}
          className="size-full object-contain [image-rendering:pixelated]"
        />
      }
    >
      <Control
        label="Beirut time"
        max={1439}
        value={time}
        readout={[Math.floor(time / 60), time % 60]
          .map((n) => String(n).padStart(2, "0"))
          .join(":")}
        change={setTime}
      />
      <Control
        label="Water clock"
        value={phase}
        readout={(phase / 10).toFixed(1) + " s"}
        change={setPhase}
      />
    </Experiment>
  )
}

function Dither() {
  const [tone, setTone] = useState(7)
  const [size, zoom] = useState(6)
  return (
    <Experiment
      title="Ordered dithering"
      source="coast.ts / dither.css"
      text="Each square has a rank from 0 to 15. A cell takes ink when its rank falls below the chosen tone. The same four-by-four tile repeats across the sample below the matrix."
      code={`rank = bayer[x % 4 + 4 * (y % 4)]\nink = rank < ${tone}\ncoverage = ${(tone / 16) * 100}%`}
      preview={
        <div className="flex size-full flex-col items-center justify-center gap-4 p-6 sm:gap-6">
          <div className="grid aspect-square h-[65%] max-w-full grid-cols-4 gap-px bg-border font-mono text-xs sm:text-base">
            {bayer.map((n) => (
              <span
                key={n}
                className={`grid place-items-center ${n < tone ? "bg-brand text-background" : "bg-background text-muted-foreground"}`}
              >
                {n}
              </span>
            ))}
          </div>
          <div
            className="dither-tone h-[20%] w-full text-brand"
            style={{
              maskImage: `var(--dither-${tone})`,
              maskSize: size * 4 + "px",
            }}
          />
        </div>
      }
    >
      <Control
        label="Ink cells"
        max={16}
        value={tone}
        readout={tone + " / 16"}
        change={setTone}
      />
      <Control
        label="Cell size"
        min={1}
        max={16}
        value={size}
        readout={size + " px"}
        change={zoom}
      />
    </Experiment>
  )
}

const modules = [
  ["Portrait", Portrait],
  [`KS-${groups.length}`, Chip],
  ["Beirut", Coast],
  ["Dither", Dither],
] as const

export function EngineeringMode({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, select] = useState(0)
  const [revision, reset] = useState(0)
  const View = modules[index][1]
  function switchTo(i: number) {
    select(i)
    dialog.current
      ?.querySelectorAll<HTMLButtonElement>("[aria-pressed]")
      [i]?.focus({ preventScroll: true })
    dialog.current?.scrollTo({ top: 0, behavior: "instant" })
  }
  useEffect(() => {
    const el = dialog.current!
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = "hidden"
    el.showModal()
    return () => {
      el.close()
      root.style.overflow = previous
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-label="Engineering mode"
      className="fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,72rem)] max-w-none overflow-y-auto overscroll-contain border border-border bg-background text-foreground backdrop:bg-black/85"
      onCancel={close}
      onPointerMove={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
        if (e.key.toLowerCase() === "x") close()
        if (/^[1-4]$/.test(e.key)) switchTo(Number(e.key) - 1)
      }}
    >
      <div className="sticky top-0 z-10 bg-background font-mono text-xs">
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6">
          <h1>
            <span className="text-brand">{"// "}</span>engineering mode
          </h1>
          <button
            type="button"
            onClick={close}
            className="cursor-pointer py-4 hover:text-brand"
          >
            close [x]
          </button>
        </div>
        <div
          role="group"
          aria-label="Inspect component"
          className="grid grid-cols-4 gap-px border-y border-border bg-border"
        >
          {modules.map(([label], i) => (
            <button
              type="button"
              key={label}
              onClick={() => switchTo(i)}
              aria-pressed={i === index}
              className="cursor-pointer bg-background py-3.5 text-muted-foreground hover:text-foreground aria-pressed:bg-foreground aria-pressed:text-background"
            >
              <span className="mr-3 hidden sm:inline">0{i + 1}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <View key={revision} />
      <div className="flex items-center justify-between border-t border-border px-5 font-mono text-xs text-muted-foreground">
        <span className="hidden sm:inline">
          [1–4] switch component · [esc] exit
        </span>
        <button
          type="button"
          className="ml-auto cursor-pointer py-4 hover:text-brand"
          onClick={() => {
            reset((n) => n + 1)
            switchTo(index)
          }}
        >
          reset parameters ↺
        </button>
      </div>
    </dialog>
  )
}
