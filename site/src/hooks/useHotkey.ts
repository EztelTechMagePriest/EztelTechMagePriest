import { useEffect } from 'react'

/** Calls fn when `key` is pressed outside text fields. */
export function useHotkey(key: string, fn: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest('input, textarea, [contenteditable="true"]')) return
      if (e.key === key && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault()
        fn()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [key, fn])
}
