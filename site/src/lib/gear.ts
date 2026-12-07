/** Outline of a simple trapezoid-tooth gear as [x, y] pairs, centred on the origin. */
export function gearOutline(teeth: number, outer: number, root: number): [number, number][] {
  const pts: [number, number][] = []
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    // root → flank up → tip → flank down, as fractions of one tooth pitch
    for (const [f, r] of [[0, root], [0.2, outer], [0.5, outer], [0.7, root]] as const) {
      pts.push([Math.cos(a + f * step) * r, Math.sin(a + f * step) * r])
    }
  }
  return pts
}

export const toSvgPoints = (pts: [number, number][], cx: number, cy: number) =>
  pts.map(([x, y]) => `${(cx + x).toFixed(1)},${(cy + y).toFixed(1)}`).join(' ')

// centre distances = sum of pitch radii ((outer+root)/2), and every gear shares one tooth size, so they mesh
/** The gear train used by both the SVG poster and the 3D scene (units are arbitrary). */
export const GEARS = [
  { teeth: 18, outer: 1.6, root: 1.38, x: 0, y: 0, hole: 0.42 },
  { teeth: 11, outer: 1.02, root: 0.82, x: 2.3, y: 0.72, hole: 0.24 },
  { teeth: 8, outer: 0.76, root: 0.57, x: -0.98, y: -1.92, hole: 0.18 },
] as const
