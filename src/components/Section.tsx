import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title: string
  children: ReactNode
}

/** A page section with its heading above its content. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-gutter py-16 md:py-24">
      <h2 id={`${id}-title`} className="font-display text-3xl md:text-4xl">
        {title}
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  )
}
