import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { repos } from '../lib/content'

type Line = { kind: 'in' | 'out' | 'err'; text: string }

const HELP = 'commands: whoami · repos · ascend · clear · help · exit'
const BANNER: Line[] = [{ kind: 'out', text: 'COGITATOR-7 // forge terminal. type `help`.' }]

const COMMANDS: Record<string, () => string[]> = {
  help: () => [HELP],
  whoami: () => [
    'Ezekiel Baroja — "Eztel Tech"',
    'BS Computer Science, 4th year · De La Salle Lipa, PH',
    'IoT elective track · independent security research',
  ],
  repos: () => repos.map((r) => `${r.name.padEnd(32)} ${(r.language ?? '—').padEnd(11)} ★${r.stars}`),
}

const ASCEND = [
  'Realm: Foundation Establishment — compiling…',
  '[██████░░░░] 61%  gathering qi',
  '[█████████░] 94%  linking spiritual roots',
  'Breakthrough deferred: insufficient qi. Retry after finals.',
]

export function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const still = useReducedMotion()
  const [lines, setLines] = useState<Line[]>(BANNER)
  const [value, setValue] = useState('')

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) {
      d.showModal() // native modal: focus trap, Esc, inert page
      input.current?.focus()
    } else if (!open && d.open) d.close()
  }, [open])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }) }, [lines])

  const print = (text: string[], kind: Line['kind'] = 'out') => setLines((l) => [...l, ...text.map((t) => ({ kind, text: t }))])

  function run(e: FormEvent) {
    e.preventDefault()
    const cmd = value.trim().toLowerCase()
    setValue('')
    if (!cmd) return
    setLines((l) => [...l, { kind: 'in', text: cmd }])
    if (cmd === 'clear') return setLines([])
    if (cmd === 'exit') return onClose()
    if (cmd === 'ascend') {
      if (still) return print(ASCEND)
      ASCEND.forEach((t, i) => timers.current.push(window.setTimeout(() => print([t]), i * 650)))
      return
    }
    const fn = COMMANDS[cmd]
    if (fn) print(fn())
    else print([`unknown command: ${cmd}. ${HELP}`], 'err')
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="term-title"
      className="m-auto w-[min(720px,calc(100vw-2rem))] border border-brass bg-bg p-0 text-fg backdrop:bg-[#0d0f12]/70"
    >
      <div className="flex items-center justify-between border-b border-line bg-panel px-4 py-2 text-xs">
        <h2 id="term-title" className="tracking-[0.2em] text-brass-ink">COGITATOR-7</h2>
        <button type="button" onClick={onClose} className="px-2 py-1 text-muted hover:text-fg" aria-label="Close terminal">
          esc ✕
        </button>
      </div>
      <div ref={log} className="h-72 overflow-auto px-4 py-3 text-sm" role="log" aria-live="polite">
        {lines.map((l, i) => (
          <pre key={i} className={`whitespace-pre-wrap break-words font-mono ${l.kind === 'in' ? 'text-fg' : l.kind === 'err' ? 'text-accent-ink' : 'text-muted'}`}>
            {l.kind === 'in' ? `> ${l.text}` : l.text}
          </pre>
        ))}
      </div>
      <form onSubmit={run} className="flex items-center gap-2 border-t border-line px-4 py-3 text-sm">
        <label htmlFor="term-in" className="text-accent-ink">&gt;</label>
        <input
          id="term-in"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          aria-label="Terminal command"
          className="flex-1 bg-transparent text-fg outline-none placeholder:text-muted focus-visible:outline-none"
          placeholder="help"
        />
      </form>
    </dialog>
  )
}
