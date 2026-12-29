import { techIcons } from '../data/techIcons'

interface TechIconProps {
  name: string
  className?: string
}

/** The icon for a technology, or nothing if there isn't one yet. */
export default function TechIcon({ name, className = '' }: TechIconProps) {
  const icon = techIcons[name]
  if (!icon) return null

  if (typeof icon === 'string') {
    // Masking gives image logos the current text color, like the other icons.
    return (
      <span
        aria-hidden
        className={`inline-block size-[1em] shrink-0 bg-current ${className}`}
        style={{ mask: `url("${icon}") center / contain no-repeat` }}
      />
    )
  }

  const Icon = icon
  return <Icon aria-hidden className={className} />
}
