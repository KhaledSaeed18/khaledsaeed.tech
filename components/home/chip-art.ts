// Flat artwork printed on the different planes of the package. Rasterize
// once, then project these surfaces as the viewer turns the part.
type Pen = CanvasRenderingContext2D
export const copper = "#d9634a",
  teal = "#4f9590",
  bone = "#ebe7e1",
  ink = "#1a1715"
export const numberOf = (n: number) => String(n).padStart(2, "0")

export function packagePins(layers: { items: string[] }[]) {
  const pins = layers.flatMap(({ items }, group) =>
    items.map((name) => ({ name, group }))
  )
  const groups = pins.map((pin) => pin.group)
  while (groups.length % 4) groups.push(-1)
  return { pins, groups }
}

export function pinPosition(
  i: number,
  sideCount: number,
  radius: number,
  span = 278
): [number, number] {
  const u = (((i % sideCount) + 0.5) / sideCount - 0.5) * span
  switch (Math.floor(i / sideCount)) {
    case 0:
      return [-radius, u]
    case 1:
      return [u, radius]
    case 2:
      return [radius, -u]
    default:
      return [-u, -radius]
  }
}

// A short fan-out before the parallel runs leave the package.
export function trace(i: number, n: number) {
  const path = new Path2D()
  for (const [radius, span] of [
    [204, 278],
    [235 + (i % 4) * 7, 278],
    [325 + (i % 4) * 7, 444],
    [590, 444],
  ]) {
    path.lineTo(...pinPosition(i, n, radius, span))
  }
  return path
}

function texture(size: number, scale: number, draw: (c: Pen) => void) {
  const sheet = document.createElement("canvas")
  sheet.width = sheet.height = size * scale
  const c = sheet.getContext("2d")!
  c.scale(scale, scale)
  c.translate(size / 2, size / 2)
  draw(c)
  return sheet
}

function grain(c: Pen, size: number, strength: number) {
  let seed = 67
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  c.save()
  c.globalAlpha = strength
  for (let i = 0; i < size * size * 0.23; i++) {
    c.fillStyle = rand() > 0.5 ? bone : ink
    c.fillRect((rand() - 0.5) * size, (rand() - 0.5) * size, 1, 0.7)
  }
  c.restore()
}

function label(
  c: Pen,
  text: string,
  size: number,
  x: number,
  y: number,
  bold = false
) {
  c.font = `${bold ? 700 : 500} ${size}px monospace`
  c.fillText(text, x, y)
}

function metal(c: Pen, colors: string[], size: number) {
  const fill = c.createLinearGradient(-size / 2, -size / 2, size / 2, size / 2)
  colors.forEach((color, i) =>
    fill.addColorStop(i / (colors.length - 1), color)
  )
  c.fillStyle = fill
  c.fillRect(-size / 2, -size / 2, size, size)
}

function board(c: Pen, n: number, paths: Path2D[]) {
  // The lid's staggered square screen, printed lightly beneath the traces.
  const tile = texture(8, 1, (pen) => {
    pen.fillStyle = ink
    pen.fillRect(-4, -4, 8, 8)
    pen.fillStyle = bone
    pen.globalAlpha = 0.16
    pen.fillRect(-4, -4, 2, 2)
    pen.fillRect(0, 0, 2, 2)
  })
  c.fillStyle = c.createPattern(tile, "repeat")!
  c.fillRect(-600, -600, 1200, 1200)
  for (const path of paths) {
    c.strokeStyle = "#161413"
    c.lineWidth = 5
    c.stroke(path)
    c.strokeStyle = "#48413a"
    c.lineWidth = 2.5
    c.stroke(path)
  }
  for (let side = 0; side < 4; side++) {
    c.rotate(Math.PI / 2)
    c.strokeStyle = "#a6a09a99"
    c.lineWidth = 1.4
    c.stroke(
      new Path2D("M-156 -218 H-218 V-156 M-205 -206 H-190 M-197 -214 V-198")
    )
    c.fillStyle = "#b1a89d99"
    label(c, "U" + numberOf(side + 1), 12, -214, -225)
    for (let k = 0; k < n; k++) {
      const x = ((k + 0.5) / n - 0.5) * 278
      c.fillStyle = "#121110"
      c.fillRect(x - 7, -213, 14, 42)
      c.fillStyle = "#847971"
      c.fillRect(x - 6, -211, 12, 34)
      c.fillStyle = "#534e49"
      c.fillRect(x - 5, -209, 10, 30)
      if (k === 0 || k === n - 1) {
        c.fillStyle = "#b7afa7"
        c.textAlign = "center"
        label(c, numberOf([3, 2, 1, 4][side] * n - k), 10, x, -218)
        c.textAlign = "start"
      }
    }
    // Rows of soldered components and vias outside the footprint.
    for (let j = 0; j < 3; j++) {
      const y = -260 - 47 * j
      for (let k = 0; k < 4; k++) {
        const x = -275 - k * 23
        c.fillStyle = "#131211"
        c.fillRect(x - 2, y - 2, 18, 35)
        c.fillStyle = "#6b645c"
        c.fillRect(x, y, 13, 29)
        c.fillStyle = "#b3a899"
        c.fillRect(x, y, 12, 4)
        c.fillRect(x, y + 23, 12, 4)
        c.fillStyle = "#302d29"
        c.fillRect(x, y + 5, 13, 17)
        c.fillStyle = "#554e46"
        c.fillRect(x, y + 6, 2, 15)
      }
      c.fillStyle = "#a6a09a88"
      label(c, "R" + numberOf(j + 1 + side * 3), 10, -380, y + 17)
    }
    for (let k = 0; k < 14; k++) {
      const x = -220 - 18 * k
      c.fillStyle = "#766b5d"
      c.fillRect(x, -194, 6, 6)
      c.fillStyle = "#181614"
      c.fillRect(x + 1, -193, 4, 4)
    }
  }
}

function base(c: Pen) {
  metal(c, ["#69625c", "#353230", "#403c39", "#252321"], 340)
  grain(c, 340, 0.16)
  c.strokeStyle = "#171615"
  c.lineWidth = 3
  c.strokeRect(-160, -160, 320, 320)
  c.strokeStyle = "#716b63"
  c.lineWidth = 1
  c.strokeRect(-158, -158, 316, 316)
  c.fillStyle = copper
  c.fillRect(-151, -151, 10, 10)
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2)
    c.fillStyle = "#1a1817"
    c.fillRect(125, 125, 16, 16)
    c.fillStyle = "#716a60"
    c.fillRect(125, 140, 16, 1)
    c.fillStyle = "#48433f"
    c.fillRect(127, 127, 12, 12)
  }
}

function silicon(c: Pen) {
  metal(c, ["#284342", "#142121", "#385553"], 164)
  for (let i = 0; i < 4; i++) {
    c.rotate(Math.PI / 2)
    for (let x = 0; x < 8; x++)
      for (let y = 0; y < 4; y++) {
        c.fillStyle = [teal, "#192e2d", "#7d9b92", "#5c807d"][
          ((x + 1) * (y + 3) + i) % 4
        ]
        c.fillRect(-72 + x * 15, -72 + y * 8, 13, 6)
        c.fillStyle = "#15201d"
        for (let k = 0; k < 3; k++)
          c.fillRect(-71 + x * 15 + k * 4, -71 + y * 8, 2, 4)
      }
    c.strokeStyle = "#b7aa88"
    c.lineWidth = 1
    for (let k = 0; k < 6; k++)
      c.strokeRect(-38 + k * 2, -38 + k * 2, 76 - k * 4, 76 - k * 4)
  }
  c.fillStyle = ink
  c.fillRect(-23, -23, 46, 46)
  mark(c, 0, 0, 0.55, bone)
}

function mark(c: Pen, x: number, y: number, scale: number, color: string) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  c.translate(-50, -50)
  c.lineWidth = 11
  c.lineCap = "square"
  c.lineJoin = "miter"
  c.strokeStyle = color
  c.stroke(new Path2D("M35.5 28V72 M70.5 28L50.5 50 70.5 72"))
  c.restore()
}

function lid(c: Pen, total: number, rev: string) {
  const printInk = "#2b0d06"
  c.fillStyle = copper
  c.fillRect(-104, -104, 208, 208)
  // A screened margin around a solid field keeps the small type legible.
  c.fillStyle = printInk
  for (let y = -104; y < 104; y += 4) {
    for (let x = -104; x < 104; x += 4) {
      if (x >= -88 && x < 88 && y >= -88 && y < 88) continue
      const offset = (y / 4) & 1 ? 2 : 0
      c.fillRect(x + offset, y, 2, 2)
    }
  }
  mark(c, -65, -64, 0.64, printInk)
  label(c, "QFP", 12, 48, -68, true)
  for (let i = 0; i < 12; i++) c.fillRect(38 + i * 4, -58, 1 + (i % 3), 10)
  label(c, `KS-${total}`, 49, -80, 15, true)
  label(c, "FULL-STACK", 15, -78, 44, true)
  label(c, "REV " + rev, 12, -78, 79)
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 8; j++) {
      if ((i * j + i + 3 * j) % 7 < 3 || i === 0 || j === 7)
        c.fillRect(49 + i * 4, 49 + j * 4, 3.5, 3.5)
    }
}

export function artwork(total: number, rev: string) {
  const n = total / 4
  const paths = Array.from({ length: total }, (_, i) => trace(i, n))
  return {
    paths,
    board: texture(1200, 1, (c) => board(c, n, paths)),
    base: texture(340, 3, base),
    die: texture(164, 3, silicon),
    lid: texture(208, 4, (c) => lid(c, total, rev)),
  }
}
