import { useEffect, useState } from 'react'

const EVENTS = ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'] as const

/** True after the first sign of a person: used to defer the heavy 3D chunk past initial load. */
export function useFirstInteraction() {
  const [interacted, setInteracted] = useState(false)
  useEffect(() => {
    if (interacted) return
    const on = () => setInteracted(true)
    EVENTS.forEach((e) => window.addEventListener(e, on, { once: true, passive: true }))
    return () => EVENTS.forEach((e) => window.removeEventListener(e, on))
  }, [interacted])
  return interacted
}
