import { Reveal, SectionHead } from './Reveal'
import { GITHUB, INTERESTS, STACK, repos } from '../lib/content'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Origin() {
  return (
    <section aria-labelledby="origin" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead id="origin" tag="// ORIGIN: PRE-AUGMENTATION" title="Before the ascension" />
      <div className="grid items-center gap-10 md:grid-cols-[280px_1fr]">
        <Reveal>
          <figure className="border border-line bg-panel p-3">
            <img src="/me.webp" width={468} height={453} loading="lazy" decoding="async" alt="Ezekiel as a young kid, grinning and pointing at the camera" className="h-auto w-full" />
            <figcaption className="mt-3 text-xs text-muted">Unit EZTEL, factory settings. Grin: fully calibrated.</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1} className="max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
          <p>
            Every tech-priest starts somewhere. This one grew up to be{' '}
            <span className="text-fg">Ezekiel Baroja</span>, a fourth-year Computer Science student at De La Salle Lipa,
            on the IoT elective track.
          </p>
          <p>
            Under the name <span className="text-fg">Eztel Tech</span> I do independent security research. Most of what I
            build is C++17/20. Python, R, C and JavaScript fill in the rest; Java, Assembly and React are in progress.
          </p>
          <p>Off-shift I write webnovels.</p>
        </Reveal>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section aria-labelledby="projects" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead id="projects" tag={`// ${repos.length} PUBLIC REPOSITORIES`} title="Projects" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <li key={r.name}>
              <Reveal delay={Math.min(i, 6) * 0.04} className="h-full">
                <a href={r.url} {...ext} className="group flex h-full flex-col border border-line bg-bg p-5 transition-colors hover:border-brass">
                  <span className="break-all text-fg group-hover:text-accent-ink">{r.name}</span>
                  {/* plain text: React escapes it; descriptions are untrusted */}
                  <span className="mt-2 flex-1 text-sm text-muted">{r.description ?? 'No description yet.'}</span>
                  <span className="mt-4 flex gap-4 text-xs text-brass-ink">
                    <span>{r.language ?? '—'}</span>
                    <span aria-label={`${r.stars} stars`}>★ {r.stars}</span>
                    <span className="ml-auto"><time dateTime={r.pushedAt}>{r.pushedAt}</time></span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Chips({ items, primary, dashed }: { items: string[]; primary?: string; dashed?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className={`border px-3 py-1.5 text-sm ${s === primary ? 'border-accent text-fg' : 'border-line text-muted'} ${dashed ? 'border-dashed' : ''}`}
        >
          {s}
        </li>
      ))}
    </ul>
  )
}

export function Stack() {
  return (
    <section aria-labelledby="stack" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead id="stack" tag="// STACK" title="Tools of the forge" />
      <Reveal className="grid gap-8 md:grid-cols-3">
        <div><h3 className="mb-3 text-xs tracking-[0.2em] text-brass-ink">LANGUAGES</h3><Chips items={STACK.core} primary="C++17/20" /></div>
        <div><h3 className="mb-3 text-xs tracking-[0.2em] text-brass-ink">LEARNING</h3><Chips items={STACK.learning} dashed /></div>
        <div><h3 className="mb-3 text-xs tracking-[0.2em] text-brass-ink">ENVIRONMENT</h3><Chips items={STACK.tools} /></div>
      </Reveal>
    </section>
  )
}

export function Interests() {
  return (
    <section aria-labelledby="interests" className="mx-auto max-w-6xl px-5 pb-24">
      <SectionHead id="interests" tag="// OFF-SHIFT" title="Interests" />
      <Reveal>
        <dl className="grid max-w-2xl grid-cols-[6.5rem_1fr] gap-x-4 gap-y-2 text-sm">
          {INTERESTS.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-brass-ink">{k}</dt>
              <dd className="text-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}

export function Contact() {
  return (
    <section aria-labelledby="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead id="contact" tag="// VOX CHANNEL" title="Contact" />
        <Reveal className="space-y-3 text-sm">
          <p>
            <a href="tel:+639691792064" className="text-fg underline decoration-brass underline-offset-4 hover:text-accent-ink">
              0969 179 2064
            </a>
          </p>
          <p>
            <a href={GITHUB} {...ext} className="text-fg underline decoration-brass underline-offset-4 hover:text-accent-ink">
              github.com/EztelTechMagePriest
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
