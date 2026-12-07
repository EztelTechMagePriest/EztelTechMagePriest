import { useCallback, useState } from 'react'

export type Theme = 'dark' | 'light'

/** Theme lives on <html data-theme>; public/theme.js sets it before paint. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch { /* private mode: theme just won't persist */ }
      return next
    })
  }, [])
  return { theme, toggle }
}
