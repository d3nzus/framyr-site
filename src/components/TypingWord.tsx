import { useEffect, useState } from 'react'

interface TypingWordProps {
  words: readonly string[]
  typingMs?: number
  deletingMs?: number
  holdMs?: number
}

function TypingWord({
  words,
  typingMs = 90,
  deletingMs = 45,
  holdMs = 1600,
}: TypingWordProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [typed, setTyped] = useState(words[0] ?? '')
  const [deleting, setDeleting] = useState(false)
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const word = words[wordIndex] ?? ''
  const text = reduced ? word : typed

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (reduced || words.length === 0) return undefined

    if (!deleting && typed === word) {
      const timer = window.setTimeout(() => setDeleting(true), holdMs)
      return () => window.clearTimeout(timer)
    }

    if (deleting && typed === '') {
      const timer = window.setTimeout(() => {
        setDeleting(false)
        setWordIndex((current) => (current + 1) % words.length)
      }, deletingMs)
      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => {
      if (deleting) {
        setTyped((current) => current.slice(0, -1))
      } else {
        setTyped(word.slice(0, typed.length + 1))
      }
    }, deleting ? deletingMs : typingMs)

    return () => window.clearTimeout(timer)
  }, [deleting, deletingMs, holdMs, reduced, typed, typingMs, word, words.length])

  return (
    <span className="typing-word" aria-live="off">
      <span className="typing-word-text">{text}</span>
      <span className="typing-word-caret" aria-hidden="true" />
    </span>
  )
}

export default TypingWord
