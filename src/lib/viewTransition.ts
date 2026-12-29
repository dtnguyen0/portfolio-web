import { flushSync } from 'react-dom'

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Applies a state update inside a View Transition, or directly where that is unsupported or unwanted. */
export function withViewTransition(update: () => void) {
  if (!('startViewTransition' in document) || prefersReducedMotion()) {
    update()
    return
  }
  const transition = document.startViewTransition(() => flushSync(update))
  // A skipped transition rejects `ready`; the update itself has still been applied.
  transition.ready.catch(() => {})
}
