import { useCallback, useState } from 'react'
import { Hero } from './components/Hero'
import { Contact, Interests, Origin, Projects, Stack } from './components/Sections'
import { Terminal } from './components/Terminal'
import { useHotkey } from './hooks/useHotkey'
import { useTheme } from './hooks/useTheme'
import { BINARY } from './lib/content'

export default function App() {
  const { theme, toggle } = useTheme()
  const [termOpen, setTermOpen] = useState(false)
  const openTerm = useCallback(() => setTermOpen(true), [])
  const closeTerm = useCallback(() => setTermOpen(false), [])
  useHotkey('~', openTerm)

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-3 focus:py-2">
        Skip to content
      </a>
      <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 text-sm">
          <a href="#top" className="text-fg"><span aria-hidden="true" className="text-brass">⚙ </span>eztel.tech</a>
          <div className="flex items-center gap-1 sm:gap-4">
            <a href="#projects" className="hidden px-2 py-1 text-muted hover:text-fg sm:inline">projects</a>
            <a href="#contact" className="hidden px-2 py-1 text-muted hover:text-fg sm:inline">contact</a>
            <button type="button" onClick={toggle} className="px-2 py-1 text-muted hover:text-fg" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              {theme === 'dark' ? 'light' : 'dark'}
            </button>
          </div>
        </div>
      </nav>

      <main id="main">
        <div id="top" />
        <Hero onOpenTerminal={openTerm} />
        <Origin />
        <Projects />
        <Stack />
        <Interests />
        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 text-xs text-muted">
          <span>© Ezekiel Baroja · Eztel Tech</span>
          <span aria-label="EZTEL, in binary" className="text-brass-ink">{BINARY}</span>
        </div>
      </footer>

      <Terminal open={termOpen} onClose={closeTerm} />
    </>
  )
}
