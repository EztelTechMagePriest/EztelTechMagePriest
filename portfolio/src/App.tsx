import { lazy, Suspense } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import Typer from './components/Typer'
import TiltCard from './components/TiltCard'

const Scene = lazy(() => import('./components/Scene'))

const GITHUB = 'https://github.com/EztelArchuserbtw71'

const learning = [
  { icon: '📊', title: 'Data Science', text: 'Cleaning, exploring and visualizing data to find the story inside it.' },
  { icon: '🧠', title: 'Machine Learning', text: 'Training models that learn patterns and make predictions.' },
  { icon: '🛠️', title: 'System Development', text: 'Designing and building software systems end to end.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 * i, duration: 0.7 } }),
}

export default function App() {
  const still = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2" />

      <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-4 font-mono text-sm backdrop-blur-sm">
        <a href="#top" className="font-semibold text-white">eztel<span className="text-accent">.dev</span></a>
        <div className="flex gap-6 text-slate-400">
          <a href="#about" className="hover:text-accent">about</a>
          <a href="#learning" className="hover:text-accent">learning</a>
          <a href="#contact" className="hover:text-accent">contact</a>
        </div>
      </nav>

      <header id="top" className="relative grid min-h-svh items-center overflow-hidden px-6 md:grid-cols-2 md:px-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(129,140,248,0.18),transparent_60%)]" />
        <div className="relative z-10 pt-24 md:pt-0">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="font-mono text-sm text-accent">
            Hi there 👋, I'm
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="mt-3 text-5xl font-bold tracking-tight text-white md:text-7xl">
            Eztel
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-2 text-slate-400">
            Ezekiel Emmanuel R. Baroja
          </motion.p>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-6 text-xl md:text-2xl">
            Learning <Typer words={['data science', 'machine learning', 'system development']} still={still} />
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-10 flex flex-wrap gap-4">
            <a href={GITHUB} className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:scale-105 hover:shadow-[0_0_30px_-5px] hover:shadow-accent">
              View my GitHub
            </a>
            <a href="#learning" className="rounded-full border border-white/15 px-6 py-3 transition hover:border-accent hover:text-accent">
              What I'm learning
            </a>
          </motion.div>
        </div>
        <div className="relative h-[50svh] md:h-svh">
          <Suspense fallback={null}>
            <Scene still={still} />
          </Suspense>
        </div>
      </header>

      <section id="about" className="mx-auto max-w-3xl px-6 py-32">
        <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="font-mono text-sm text-accent">
          01. about
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="mt-4 text-2xl leading-relaxed text-slate-300 md:text-3xl">
          I'm <span className="text-white">Eztel</span>, also known as <span className="text-white">estel71</span>. I'm a student turning curiosity about
          data into <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">models and systems that work</span>.
        </motion.p>
      </section>

      <section id="learning" className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="font-mono text-sm text-accent">02. currently learning</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {learning.map((l, i) => (
            <TiltCard key={l.title} delay={i * 0.12}>
              <div className="text-3xl">{l.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-accent">{l.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{l.text}</p>
            </TiltCard>
          ))}
        </div>
      </section>

      <section id="contact" className="px-6 py-32 text-center">
        <h2 className="font-mono text-sm text-accent">03. say hi</h2>
        <motion.p initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mt-4 text-4xl font-bold text-white md:text-5xl">
          Let's build something.
        </motion.p>
        <a href={GITHUB} className="mt-10 inline-block rounded-full border border-accent px-8 py-3 font-mono text-accent transition hover:bg-accent hover:text-ink">
          @EztelArchuserbtw71
        </a>
      </section>

      <footer className="pb-10 text-center font-mono text-xs text-slate-500">
        Built with Vite · React · TypeScript · Tailwind · Three.js · Motion
      </footer>
    </>
  )
}
