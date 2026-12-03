"use client"

import dynamic from "next/dynamic"
import * as React from "react"

// the separation itself: fetched the first time it is asked for
const Plates = dynamic(
  () => import("@/components/keys/plates").then((m) => m.Plates),
  { ssr: false }
)

/** True while the user is typing, so the shortcut stays out of the way. */
const typing = (e: KeyboardEvent) => {
  const t = e.target as HTMLElement | null
  return (
    !!t &&
    (t.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName) ||
      t.getAttribute("role") === "slider")
  )
}

/**
 * Plate separation is a tool most readers never pull, so its code does not
 * ride along with every page. This waits for the first `x` (or the command
 * from the job ticket and the mark-up slip), then loads the plates already
 * pulled. From then on the plates listen for themselves.
 */
export function PlatesLoader() {
  const [asked, setAsked] = React.useState(false)

  React.useEffect(() => {
    if (asked) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || typing(e)) return
      if (e.key !== "x" && e.key !== "X") return
      e.preventDefault()
      setAsked(true)
    }
    const onCommand = (e: Event) =>
      (e as CustomEvent<string>).detail === "plates" && setAsked(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("ks:command", onCommand)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("ks:command", onCommand)
    }
  }, [asked])

  return asked ? <Plates pulled /> : null
}
