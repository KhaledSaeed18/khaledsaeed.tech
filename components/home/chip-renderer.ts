import { artwork, bone, copper, ink, pinPosition, teal } from "./chip-art"

type Point = [number, number]
export type ChipState = {
  yaw: number
  open: number
  phase: number
  group: number
  selected: number
  reduced: boolean
}

export function packageGeometry(open: number) {
  const die = 58 + open * 80
  return { pitch: 0.73 - open * 0.26, die, cap: die + 6 + open * 113 }
}

/** Orthographic package model. Rotate in the board plane and pitch the
 * camera lower as the silicon and copper cap separate. Each horizontal
 * printing is an affine projection, with the side walls drawn in depth order. */
export function createChip(
  canvas: HTMLCanvasElement,
  groups: number[],
  rev: string
) {
  const c = canvas.getContext("2d")!
  const total = groups.length,
    n = total / 4
  const art = artwork(total, rev)
  const hits: Point[] = []
  let scale = 1
  let lidInverse: DOMMatrix | undefined
  function draw({ yaw, open, phase, group, selected, reduced }: ChipState) {
    const w = canvas.width,
      h = canvas.height
    if (!w || !h) return
    const sin = Math.sin(yaw),
      cos = Math.cos(yaw)
    const { pitch, die, cap } = packageGeometry(open)
    const rise = Math.sqrt(1 - pitch * pitch)
    scale = Math.min(w / 685, h / (510 + open * 58))
    const ox = w / 2,
      oy = h / 2 + scale * (27 + open * 101)
    const project = (x: number, y: number, z: number): Point => [
      ox + scale * (x * cos - y * sin),
      oy + scale * ((x * sin + y * cos) * pitch - z * rise),
    ]
    function plane(z: number) {
      c.setTransform(
        scale * cos,
        scale * sin * pitch,
        -scale * sin,
        scale * cos * pitch,
        ...project(0, 0, z)
      )
    }
    function face(points: Point[], color: string) {
      c.resetTransform()
      c.fillStyle = color
      c.beginPath()
      for (const p of points) c.lineTo(...p)
      c.closePath()
      c.fill()
    }
    function square(radius: number, z: number) {
      return [-1, 1].flatMap((sign) => [
        project(sign * radius, sign * radius, z),
        project(-sign * radius, sign * radius, z),
      ])
    }
    function solid(
      radius: number,
      z: number,
      height: number,
      colors: string[],
      surface?: HTMLCanvasElement
    ) {
      const base = square(radius, z),
        top = square(radius, z + height)
      for (let k = 0; k < 4; k++) {
        const j = (k + 1) % 4
        if (base[k][1] + base[j][1] < 2 * project(0, 0, z)[1]) continue
        face(
          [base[k], base[j], top[j], top[k]],
          base[k][1] > base[j][1] ? colors[0] : colors[1]
        )
      }
      plane(z + height)
      if (surface)
        c.drawImage(surface, -radius, -radius, 2 * radius, 2 * radius)
      else {
        c.fillStyle = colors[2]
        c.fillRect(-radius, -radius, 2 * radius, 2 * radius)
      }
    }
    function shadow(r: number, z: number, spread: number, amount: number) {
      plane(z)
      for (let i = 1; i <= 8; i++) {
        const d = (i * spread) / 8
        c.fillStyle = `rgba(0,0,0,${amount / 8})`
        c.fillRect(-r - d * 0.7, -r - d * 0.45, 2 * r + 2 * d, 2 * r + d * 2)
      }
    }
    function active(i: number) {
      return group === groups[i]
    }
    const accent = group >= 6 ? teal : copper
    c.resetTransform()
    c.fillStyle = ink
    c.fillRect(0, 0, w, h)
    plane(0)
    c.drawImage(art.board, -600, -600)
    // Current travels from each active contact towards the package.
    art.paths.forEach((path, i) => {
      if (!active(i)) return
      c.strokeStyle = accent
      c.lineWidth = i === selected ? 5 : 2.5
      c.stroke(path)
      if (!reduced) {
        c.setLineDash([14, 180])
        c.lineDashOffset = phase * 110 + i * 37
        c.strokeStyle = bone
        c.lineWidth = 3
        c.stroke(path)
        c.setLineDash([])
      }
    })
    // Let the board recede into the page at the low viewing angle.
    for (let i = 0; i < 4; i++) {
      const fade = c.createLinearGradient(0, 385, 0, 582)
      fade.addColorStop(0, "#1a171500")
      fade.addColorStop(1, ink)
      c.fillStyle = fade
      c.fillRect(-601, 385, 1202, 216)
      c.rotate(Math.PI / 2)
    }
    shadow(180, 0, 34, 1.45)
    // Bent gull-wing leads, including the heel, riser and solder foot.
    function lead(i: number) {
      const on = active(i),
        picked = i === selected
      const side = Math.floor(i / n)
      const edge = (r: number, z: number, d: number) => {
        const [x, y] = pinPosition(i, n, r)
        return project(
          x + [0, 1, 0, -1][side] * d,
          y + [1, 0, -1, 0][side] * d,
          z
        )
      }
      const bend = [
        [165, 29],
        [181, 29],
        [187, 25],
        [192, 7],
        [197, 4],
        [209, 4],
      ]
      const colors =
        on && group >= 6
          ? [accent, "#a7dcd2", accent, "#c6efe8", accent]
          : on
            ? [accent, "#ffbb91", accent, "#f9c8a8", accent]
            : ["#ada79f", "#ebe7e1", "#766f66", "#e9e1d5", "#a6a09a"]
      const width = 4.8
      const points = bend.map(([r, z]) => [
        edge(r, z, -width),
        edge(r, z, width),
      ])
      const near = edge(210, 0, 0)[1] > edge(166, 0, 0)[1]
      for (let j = 0; j < 5; j++) {
        const k = near ? j : 4 - j
        const [a, b] = points[k],
          [d, e] = points[k + 1]
        const front = a[1] > b[1] ? 0 : 1
        const [r, z] = bend[k],
          [rr, zz] = bend[k + 1]
        const off = front ? width : -width
        face(
          [
            points[k][front],
            edge(r, z - 4, off),
            edge(rr, zz - 4, off),
            points[k + 1][front],
          ],
          on ? (group >= 6 ? "#26534f" : "#853d30") : "#4a4540"
        )
        face([a, b, e, d], picked ? bone : colors[k])
      }
    }
    const front = (i: number) =>
      project(...pinPosition(i, n, 205), 0)[1] >
      project(...pinPosition(i, n, 170), 0)[1]
    for (let i = 0; i < total; i++) if (!front(i)) lead(i)
    solid(166, 7, 9, ["#1a1715", "#292625", "#34312f"])
    solid(172, 16, 13, ["#2d2927", "#171514", "#656059"])
    solid(172, 29, 2, ["#91897f", "#625d57", "#191716"])
    solid(170, 31, 14, ["#403c39", "#2a2725", "#57534e"], art.base)
    for (let i = 0; i < total; i++) if (front(i)) lead(i)
    // Bonding pads around the die, in the same order as the external pins.
    plane(45)
    for (let i = 0; i < total; i++) {
      const [x, y] = pinPosition(i, n, 155)
      const [u, v] = pinPosition(i, n, 101, 166)
      c.lineWidth = active(i) ? 2.6 : 1.4
      c.strokeStyle = active(i) ? accent : "#968575"
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(u, v)
      c.stroke()
      c.fillStyle = active(i) ? bone : "#b9ab96"
      c.fillRect(x - 2.5, y - 2.5, 5, 5)
    }
    shadow(90, 45, 18, 0.8)
    if (open > 0.01) {
      // The separated planes have thin registration lines to their corners.
      c.resetTransform()
      c.lineWidth = scale
      c.strokeStyle = "#ebe7e16b"
      c.setLineDash([4 * scale, 5 * scale])
      for (const x of [-92, 92])
        for (const y of [-92, 92]) {
          c.beginPath()
          c.moveTo(...project(x, y, 45))
          c.lineTo(...project(x, y, cap))
          c.stroke()
        }
      c.setLineDash([])
    }
    function bond(i: number) {
      const [x, y] = pinPosition(i, n, 101, 166)
      const [u, v] = pinPosition(i, n, 80, 143)
      c.resetTransform()
      c.beginPath()
      c.moveTo(...project(x, y, 45))
      c.quadraticCurveTo(...project(x, y, die + 21), ...project(u, v, die))
      c.strokeStyle = active(i) ? accent : "#c2a687"
      c.lineWidth = scale * (active(i) ? 2 : 1)
      c.stroke()
    }
    for (let i = 0; i < total; i++) if (!front(i)) bond(i)
    solid(93, die - 13, 9, ["#827667", "#4a433b", "#baac93"])
    const dieRadius = 86
    solid(dieRadius, die - 4, 4, ["#394946", "#1b2e2d", ink], art.die)
    for (let i = 0; i < total; i++) if (front(i)) bond(i)
    if (open < 0.4) shadow(104, 45, 16, 1 - open * 2.5)
    solid(106, cap, 8, ["#292523", "#1b1815", "#897563"])
    solid(108, cap + 8, 12, ["#a64732", "#883c2b", copper])
    const lidRadius = 104
    solid(lidRadius, cap + 20, 3, ["#a64732", "#883c2b", copper], art.lid)
    lidInverse = c.getTransform().inverse()
    if (open > 0.75 && canvas.clientWidth >= 475) {
      c.resetTransform()
      c.globalAlpha = Math.min(1, (open - 0.75) * 4)
      function note(text: string, z: number, radius: number, dir: number) {
        const [x, y] = project(0, 0, z)
        // Intersect the horizontal centerline with the rotated square's edge.
        const reach = radius / Math.max(Math.abs(cos), Math.abs(sin))
        const start = x + dir * scale * reach
        const end = x + dir * scale * 234
        c.beginPath()
        c.moveTo(start, y)
        c.lineTo(end, y)
        c.strokeStyle = bone
        c.lineWidth = scale
        c.stroke()
        c.fillStyle = bone
        c.fillRect(start - 3 * scale, y - 3 * scale, 6 * scale, 6 * scale)
        c.font = `${14 * scale}px monospace`
        c.textAlign = dir === 1 ? "left" : "right"
        const width = c.measureText(text).width + 16 * scale
        c.fillStyle = ink
        c.fillRect(
          dir === 1 ? end : end - width,
          y - 13 * scale,
          width,
          26 * scale
        )
        c.fillStyle = bone
        c.fillText(text, end + dir * 8 * scale, y + 5 * scale)
      }
      note("lid", cap + 23, lidRadius, 1)
      note("die", die, dieRadius, -1)
      c.globalAlpha = 1
    }
    // Pick against the exposed terminals, with a square probe on the selected one.
    for (let i = 0; i < total; i++) {
      const tip = project(...pinPosition(i, n, 204), 4)
      hits[i] = tip
      if (i !== selected) continue
      // When the user turns a contact away, keep the probe out of the die.
      const marker = project(...pinPosition(i, n, front(i) ? 220 : 260), 5)
      c.resetTransform()
      const r = scale * 7
      c.fillStyle = ink
      c.fillRect(marker[0] - r, marker[1] - r, 2 * r, 2 * r)
      c.strokeStyle = bone
      c.lineWidth = scale * 2
      c.strokeRect(marker[0] - r, marker[1] - r, 2 * r, 2 * r)
      c.fillStyle = accent
      c.fillRect(marker[0] - r / 2, marker[1] - r / 2, r, r)
    }
  }
  function pick(clientX: number, clientY: number) {
    const box = canvas.getBoundingClientRect()
    const x = ((clientX - box.left) * canvas.width) / box.width,
      y = ((clientY - box.top) * canvas.height) / box.height
    const local = lidInverse?.transformPoint({ x, y })
    if (local && Math.abs(local.x) <= 104 && Math.abs(local.y) <= 104)
      return "lid"
    let best = -1,
      distance = scale * 22
    hits.forEach(([a, b], i) => {
      const d = Math.hypot(x - a, y - b)
      if (groups[i] >= 0 && d < distance) {
        best = i
        distance = d
      }
    })
    return best
  }
  return { draw, pick }
}
