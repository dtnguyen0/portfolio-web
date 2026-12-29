import { useCallback, useState } from 'react'
import { withViewTransition } from '../lib/viewTransition'

type Theme = 'light' | 'dark'

/** The initial theme is set by the inline script in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  /** Switches theme, revealing the new one in a circle growing from `origin`. */
  const toggleTheme = useCallback(
    (origin: DOMRect) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark'
      const root = document.documentElement
      root.style.setProperty('--reveal-x', `${origin.left + origin.width / 2}px`)
      root.style.setProperty('--reveal-y', `${origin.top + origin.height / 2}px`)
      withViewTransition(() => {
        root.dataset.theme = next
        setTheme(next)
      })
      try {
        localStorage.setItem('theme', next)
      } catch {
        // Storage can be blocked; the theme still applies for this visit.
      }
    },
    [theme],
  )

  return { theme, toggleTheme }
}
