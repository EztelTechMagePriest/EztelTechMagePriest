import { memo } from 'react'
import { GEARS, gearOutline, toSvgPoints } from '../lib/gear'

const FILLS = ['var(--brass)', 'var(--fg)', 'var(--accent)']
const S = 60 // px per gear unit

/** Static stand-in for the 3D scene: shown first, and for reduced motion / no WebGL. */
export const HeroPoster = memo(function HeroPoster() {
  return (
    <svg viewBox="-124 -143 343 343" className="h-full w-full" aria-hidden="true">
      {GEARS.map((g, i) => (
        <g key={i} transform={`translate(${g.x * S} ${-g.y * S})`}>
          <polygon
            points={toSvgPoints(gearOutline(g.teeth, g.outer * S, g.root * S), 0, 0)}
            fill="none"
            stroke={FILLS[i]}
            strokeOpacity={i === 2 ? 0.9 : 0.55}
            strokeWidth={2}
          />
          <circle r={g.hole * S} fill="none" stroke={FILLS[i]} strokeOpacity={0.5} strokeWidth={2} />
        </g>
      ))}
      <circle r={14} fill="var(--accent)" />
      <circle r={26} fill="none" stroke="var(--accent)" strokeOpacity={0.5} />
    </svg>
  )
})
