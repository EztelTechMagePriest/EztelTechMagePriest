import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { HeroPoster } from './HeroPoster'
import { useInView } from '../hooks/useInView'
import { usePageVisible } from '../hooks/usePageVisible'
import { useFirstInteraction } from '../hooks/useFirstInteraction'
import { useWebGL } from '../hooks/useWebGL'

const HeroScene = lazy(() => import('./HeroScene'))

export function Hero({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const inView = useInView(stage)
  const visible = usePageVisible()
  const interacted = useFirstInteraction()
  const webgl = useWebGL()
  const still = useReducedMotion()
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])
  // 3D only loads after a person shows up, and never for reduced motion or without WebGL
  const want3d = webgl && !still && interacted

  return (
    <section aria-labelledby="hero-title" className="scanlines relative overflow-hidden border-b border-line">
      <div className="mx-auto grid min-h-[88svh] max-w-6xl items-center gap-6 px-5 pb-12 pt-24 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-sm text-brass-ink">
            &gt; EZTEL.TECH :: MAGOS-PRIEST <span className="text-accent-ink">// ONLINE</span>
            <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" aria-hidden="true" />
          </p>
          <h1 id="hero-title" className="mt-5 font-serif text-5xl leading-none text-fg sm:text-7xl">
            Ezekiel Baroja
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Fourth-year BS Computer Science at De La Salle Lipa, Philippines. IoT elective track.
            Independent security research as <span className="text-fg">Eztel Tech</span>. Mostly C++.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a href="#projects" className="rounded-sm bg-accent px-5 py-3 text-[#e6dcc6] transition-colors hover:bg-[#9c1f18]">
              View projects
            </a>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="rounded-sm border border-line px-5 py-3 text-fg transition-colors hover:border-brass"
            >
              Open cogitator <kbd className="ml-1 text-brass-ink">~</kbd>
            </button>
          </div>
        </div>

        <div ref={stage} className="relative aspect-square w-full max-w-[520px] justify-self-center">
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}>
            <HeroPoster />
          </div>
          {want3d && (
            <Suspense fallback={null}>
              <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
                <HeroScene running={inView && visible} onReady={onReady} />
              </div>
            </Suspense>
          )}
        </div>
      </div>
    </section>
  )
}
