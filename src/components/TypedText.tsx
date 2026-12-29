import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../lib/viewTransition'

/** How long the cursor blinks alone before typing starts. */
const START_DELAY_MS = 1300
const KEY_DELAY_MS = 110
/** A short hesitation between words, before the space is typed. */
const WORD_DELAY_MS = 450

/** Types out `text` once on load, leaving a blinking cursor at the end. */
export default function TypedText({ text }: { text: string }) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0))
  const typing = count > 0 && count < text.length

  useEffect(() => {
    if (count >= text.length) return
    let delay = KEY_DELAY_MS
    if (count === 0) delay = START_DELAY_MS
    else if (text[count] === ' ') delay = WORD_DELAY_MS
    const timer = setTimeout(() => setCount(count + 1), delay)
    return () => clearTimeout(timer)
  }, [count, text])

  return (
    <>
      <span className="sr-only">{text}</span>
      {/* Untyped letters are hidden, not missing, so the layout never shifts. */}
      <span aria-hidden>
        {text.slice(0, count)}
        <span className="relative">
          <span
            className={`absolute top-[0.12em] left-[0.05em] h-[0.88em] w-[0.055em] bg-current ${
              typing ? '' : 'cursor-blink'
            }`}
          />
        </span>
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </>
  )
}
