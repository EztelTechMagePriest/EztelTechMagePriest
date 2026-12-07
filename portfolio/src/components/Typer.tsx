import { useEffect, useState } from 'react'

// Cycles through words with a type/delete effect.
export default function Typer({ words, still }: { words: string[]; still: boolean }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState(still ? words[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (still) return
    const word = words[i % words.length]
    const done = !deleting && text === word
    const empty = deleting && text === ''
    const t = setTimeout(
      () => {
        if (done) return setDeleting(true)
        if (empty) {
          setDeleting(false)
          return setI(i + 1)
        }
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      },
      done ? 1600 : deleting ? 35 : 70,
    )
    return () => clearTimeout(t)
  }, [text, deleting, i, words, still])

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent align-middle" style={{ height: '1em' }} />
    </span>
  )
}
