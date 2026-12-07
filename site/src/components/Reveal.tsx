import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

/** Fades a block up once, when it scrolls into view. Static under reduced motion. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const still = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ id, tag, title }: { id: string; tag: string; title: string }) {
  return (
    <header className="mb-8">
      <p className="text-xs tracking-[0.2em] text-brass-ink">{tag}</p>
      <h2 id={id} className="mt-2 scroll-mt-24 font-serif text-3xl text-fg sm:text-4xl">{title}</h2>
    </header>
  )
}
