/**
 * A WebGL canvas can only be read in the same task that drew it (its buffer
 * is not preserved), so nothing else can copy the portrait on its own
 * schedule. Canvases that want to be copied (the plate separation splits
 * the portrait by ink) call `tap` right after they draw, and register
 * `redraw` so a reader can ask for a frame when nothing is animating.
 */
type Tap = (source: HTMLCanvasElement) => void

const taps = new Set<Tap>()
const redraws = new Set<() => void>()

export const frameTap = {
  /** Called by a canvas after every frame it draws. */
  tap(source: HTMLCanvasElement) {
    if (taps.size) taps.forEach((t) => t(source))
  },
  /** Called by a reader to receive frames. Returns the unsubscribe. */
  listen(t: Tap) {
    taps.add(t)
    redraws.forEach((r) => r())
    return () => void taps.delete(t)
  },
  /** Called by a canvas to be asked for a frame. Returns the unsubscribe. */
  onRedraw(r: () => void) {
    redraws.add(r)
    return () => void redraws.delete(r)
  },
}
