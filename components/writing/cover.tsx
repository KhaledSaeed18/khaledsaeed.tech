import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * Article covers. Every cover is drawn on one 2000 x 840 template: the
 * headline on the left and a coloured plate with the dithered object on the
 * right, at x 1328 to 1904 and y 84 to 764. `Cover` shows the whole card;
 * `CoverPlate` shows the plate alone, for lists where the title is already
 * set in type beside it. A cover drawn off the template needs new numbers.
 */
const W = 2000
const H = 840
const PLATE = { x: 1328, y: 84, w: 576, h: 680 }

export function Cover({
  src,
  priority,
  className,
}: {
  src: string
  priority?: boolean
  className?: string
}) {
  return (
    <Image
      src={src}
      // the headline it carries is the page's own h1
      alt=""
      width={W}
      height={H}
      priority={priority}
      sizes="(min-width: 768px) 768px, 100vw"
      className={cn("block h-auto w-full border border-border", className)}
    />
  )
}

export function CoverPlate({
  src,
  sizes = "640px",
  className,
}: {
  src: string
  /** Width of the whole card, about 3.5 times the plate's. */
  sizes?: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative block overflow-hidden", className)}
      style={{ aspectRatio: `${PLATE.w} / ${PLATE.h}` }}
    >
      <Image
        src={src}
        alt=""
        width={W}
        height={H}
        sizes={sizes}
        className="absolute h-auto max-w-none"
        style={{
          width: `${(W / PLATE.w) * 100}%`,
          left: `${(-PLATE.x / PLATE.w) * 100}%`,
          top: `${(-PLATE.y / PLATE.h) * 100}%`,
        }}
      />
    </span>
  )
}
