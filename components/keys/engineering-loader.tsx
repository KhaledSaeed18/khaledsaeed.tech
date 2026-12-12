"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

const EngineeringMode = dynamic(
  () => import("./engineering-mode").then((m) => m.EngineeringMode),
  { ssr: false }
)

export function EngineeringLoader() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.repeat ||
        e.metaKey ||
        e.altKey ||
        e.ctrlKey ||
        e.key.toLowerCase() !== "x"
      )
        return
      const target = e.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest(
            'input,textarea,select,[role="slider"],[role="dialog"]'
          ))
      )
        return
      e.preventDefault()
      setOpen(true)
    }
    function command(e: Event) {
      if ((e as CustomEvent<string>).detail === "engineering") setOpen(true)
    }
    window.addEventListener("keydown", key)
    window.addEventListener("ks:command", command)
    return () => {
      window.removeEventListener("keydown", key)
      window.removeEventListener("ks:command", command)
    }
  }, [])
  return open ? <EngineeringMode close={() => setOpen(false)} /> : null
}
