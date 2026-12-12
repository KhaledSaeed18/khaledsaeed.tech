// A miniature coastal print. One cell is one ink, on the same 4x4 Bayer
// screen as the portrait. Only the water and beacon change between frames.
export const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const paper = 0,
  teal = 1,
  red = 2,
  bone = 3
const size = 320,
  horizon = 220
const clamp = (v: number) => Math.max(0, Math.min(1, v))

export function coastLight(minutes: number) {
  const hour = minutes / 60
  const altitude = Math.sin(((hour - 6) * Math.PI) / 12)
  return {
    hour,
    altitude,
    sunY: Math.round(165 - 107 * Math.abs(altitude)),
    sunlight: hour >= 6 && hour <= 18,
    horizon,
    size,
  }
}

export function paintCoast(canvas: HTMLCanvasElement, minutes: number) {
  const c = canvas.getContext("2d")
  if (!c) return
  const styles = getComputedStyle(canvas)
  const palette = [
    "ink-bone",
    "stock-teal",
    "stock-terracotta",
    "stock-bone",
  ].map((key) => {
    const hex = styles.getPropertyValue("--" + key).trim()
    return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
  })
  const image = c.createImageData(size, size)
  const cells = new Uint8Array(size * size)
  function dot(x: number, y: number, color: number, tone = 16) {
    if (x < 0 || x >= size || y < 0 || y >= size) return
    cells[y * size + x] = bayer[(x & 3) + (y & 3) * 4] < tone ? color : paper
  }
  function rect(
    x: number,
    y: number,
    w: number,
    h: number,
    color: number,
    tone = 16
  ) {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) dot(x + i, y + j, color, tone)
  }
  let seed = 82
  function random(n: number) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return Math.floor((n * seed) / 4294967296)
  }
  const { hour, altitude, sunY, sunlight } = coastLight(minutes)
  const day = clamp((altitude + 0.18) * 3)
  const dusk = clamp(1 - Math.abs(altitude) * 2.1)
  const sky = altitude > 0.28 ? teal : red
  const sunX = Math.round(49 + 18 * Math.cos(((hour - 6) * Math.PI) / 6))
  const sun = sunlight ? red : bone
  for (let y = 0; y < horizon; y++) {
    const density = clamp((y - 18) / 160)
    for (let x = 0; x < size; x++) {
      const glow = clamp(1 - Math.hypot(x - sunX, y - sunY) / 85)
      dot(
        x,
        y,
        dusk > 0.35 ? red : teal,
        Math.floor(
          density * density * (5 + day * 5 + dusk * 5) + glow * glow * 5
        )
      )
    }
  }
  for (let i = 0; i < 100; i++) {
    const x = random(320),
      y = random(151) + 8
    if (i < day * 100) continue
    dot(x, y, i % 4 ? bone : teal)
    if (i % 12 === 0) {
      rect(x - 2, y, 5, 1, bone)
      rect(x, y - 2, 1, 5, bone)
    }
  }
  // The square moon and sun keep their lit edge above the sea.
  const r = sunlight ? 21 : 14
  rect(sunX - r, sunY - r, r * 2, r * 2, sun)
  if (!sunlight) {
    rect(sunX + 1, sunY - r, 13, 28, bone, 10)
    rect(sunX - 8, sunY - 8, 6, 5, bone, 12)
    rect(sunX - 5, sunY + 4, 4, 4, bone, 11)
    rect(sunX + 5, sunY - 2, 6, 6, bone, 5)
  } else
    for (let i = 0; i < 5; i++)
      rect(sunX - r, sunY + 3 + i * 4, 2 * r, 1, paper)
  // Wind-stretched bands of cloud.
  for (let i = 0; i < 13; i++) {
    const x = ((random(400) + Math.floor(hour * 3)) % 400) - 55,
      y = 36 + random(110)
    const color = day > 0.5 ? bone : teal
    const tone = day > 0.5 ? 9 : 4
    for (let k = 0; k < 6; k++)
      rect(
        x + random(40),
        y + random(6),
        10 + random(40),
        1 + random(3),
        color,
        tone
      )
    rect(x - 8, y + 10, 60, 1, color, tone)
  }
  // Receding ridgelines. The left edge drops away to open water.
  for (let j = 0; j < 3; j++) {
    let noise = 0
    for (let x = 0; x < size; x++) {
      noise = noise * 0.86 + random(5) - 2
      const ridge = Math.floor(
        194 +
          j * 14 -
          x * 0.17 +
          10 * Math.sin(x / 27 + j * 2) +
          4 * Math.sin(x / 11 + j) +
          noise
      )
      for (let y = ridge; y < horizon; y++)
        dot(
          x,
          y,
          j === 0 ? sky : teal,
          Math.max(1, 11 - j * 4 + day * 2 - (y - ridge) * 0.18)
        )
    }
  }
  // Hillside apartment blocks with roof tanks, aerials and lit balconies.
  for (let row = 0; row < 4; row++) {
    let x = 97 + row * 26
    while (x < size) {
      const width = 9 + random(16),
        h = 12 + random(34)
      const y = Math.floor(217 - (3 - row) * (x - 90) * 0.069 - h)
      rect(x, y, width, h + 15, paper)
      rect(x, y, 3, h, teal, 4 + day * 6)
      rect(x, y, width, 1, day > 0.5 ? bone : teal, 10)
      rect(x + 4, y - 4, 4, 4, teal, 6)
      if (random(3) === 0) {
        rect(x + 5, y - 12, 1, 12, bone, 8)
        dot(x + 5, y - 13, red)
      }
      for (let v = y + 4; v < y + h; v += 5) {
        for (let u = x + 4; u < x + width - 1; u += 4) {
          const lit = random(10) < 4 - day * 3
          const light = random(3) ? red : bone
          rect(u, v, 2, 2, lit ? light : teal, lit ? 16 : day * 6 + 1)
        }
      }
      x += width + 1
    }
  }
  // Offshore limestone stacks, including a cut-through arch.
  function rock(left: number, width: number, height: number, arch: boolean) {
    let rough = 0
    for (let x = 0; x < width; x++) {
      rough = rough * 0.6 + random(3) - 1
      const u = x / width
      const top = Math.round(
        horizon -
          height * Math.min(1, u * 5, (1 - u) * 3.6) +
          rough +
          Math.sin(x * 0.5) * 2
      )
      const opening = arch ? Math.max(0, 1 - ((u - 0.53) * 4.6) ** 2) : 0
      const base = horizon - Math.floor(26 * opening ** 0.45)
      if (opening > 0) rect(x + left, base, 1, horizon - base, teal, 8)
      const shade = u < 0.26 ? 8 : u < 0.48 ? 3 : 1
      for (let y = top; y < base; y++)
        dot(x + left, y, u < 0.22 ? bone : teal, shade + random(3) - 2)
    }
  }
  rock(4, 23, 34, false)
  rock(25, 62, 53, true)
  // The striped light on the headland.
  const tower = 272
  rect(tower - 7, 133, 15, 75, paper)
  for (let i = 0; i < 7; i++) {
    rect(tower - 6, 135 + i * 10, 12, 10, i % 2 ? red : bone, 13)
    rect(tower + 2, 135 + i * 10, 4, 10, paper, 16)
    rect(tower - 2, 136 + i * 10, 2, 4, paper)
  }
  rect(tower - 10, 132, 20, 3, bone)
  rect(tower - 6, 122, 12, 10, paper)
  rect(tower - 4, 124, 8, 6, bone)
  rect(tower - 8, 120, 16, 3, red)
  rect(tower - 4, 117, 8, 3, red)
  rect(tower, 109, 1, 8, bone)
  dot(tower, 108, red)
  for (let x = 218; x < size; x++) {
    const y = Math.floor(218 - 22 * Math.sin((x - 218) * 0.019) + random(3))
    rect(x, y, 1, horizon - y, paper)
    dot(x, y, bone, 7)
  }
  const still = cells.slice()
  const frame = (time: number) => {
    cells.set(still)
    const beam = Math.cos(time * 0.63)
    if (day < 0.8) {
      for (let x = 1; x < 110 * Math.abs(beam); x++) {
        const px = tower + Math.sign(beam) * (x + 5)
        for (let y = -Math.floor(x / 11); y <= x / 11; y++)
          if (
            bayer[(px & 3) + ((127 + y) & 3) * 4] <
            (1 - x / 110) * 6 * (1 - day)
          )
            dot(px, 127 + y, bone)
      }
    }
    // Mirror the skyline in strips, broken up by ripples of different speeds.
    for (let y = horizon; y < size; y++) {
      const d = y - horizon
      const offset = Math.round(
        Math.sin(y * 4 + time * 1.7) * (2 + d * 0.11) + Math.cos(y + time) * 3
      )
      const sy = horizon - 1 - Math.floor(d * 0.95)
      for (let x = 0; x < size; x++) {
        const reflection =
          still[sy * size + Math.max(0, Math.min(size - 1, x + offset))]
        const shine = Math.abs(x - sunX + offset * 2) < r + d * 0.2
        const crest =
          Math.sin(x * 0.08 + y * 43 + time * 1.3) +
          Math.sin(x * 0.23 - y * 3 + time * 0.8)
        const tone = clamp((size - y) / 90)
        if (crest > 1.1 && shine) dot(x, y, sun, 15 * tone)
        else if (crest > 0.42 && reflection) dot(x, y, reflection, 11 * tone)
        else dot(x, y, teal, (1 + day * 2 + Math.max(0, crest) * 3) * tone)
      }
    }
    for (let i = 0; i < cells.length; i++) {
      const [r, g, b] = palette[cells[i]]
      image.data[i * 4] = r
      image.data[i * 4 + 1] = g
      image.data[i * 4 + 2] = b
      image.data[i * 4 + 3] = 255
    }
    c.putImageData(image, 0, 0)
  }
  return frame
}
