import { roles, type Role } from '../data/experience'
import { formatRange, getStatus } from '../lib/dates'
import Section from './Section'

function CompanyLogo({ company, logo }: Pick<Role, 'company' | 'logo'>) {
  const tile = 'size-16 shrink-0 rounded-xl sm:size-20'

  if (typeof logo === 'string') {
    return <img src={logo} alt="" loading="lazy" className={`${tile} object-cover`} />
  }

  const Icon = logo
  const initials = company
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
  return (
    <span
      aria-hidden
      className={`${tile} grid place-items-center bg-white text-[#062033] ${
        Icon ? 'text-4xl sm:text-5xl' : 'font-display text-2xl'
      }`}
    >
      {Icon ? <Icon /> : initials}
    </span>
  )
}

/** A role's point on the timeline: a glowing bubble while the role is in progress. */
function TimelineNode({ dates }: Pick<Role, 'dates'>) {
  const status = getStatus(dates)
  const position = 'absolute top-1/2 left-0 size-4 -translate-y-1/2'

  if (status === 'current') {
    return (
      <span className={position}>
        <span
          aria-hidden
          className="absolute -inset-1 rounded-full bg-accent opacity-60 motion-safe:animate-ping"
        />
        <span
          aria-hidden
          className="absolute -inset-1 rounded-full border-4 border-ground bg-accent shadow-[0_0_0_2px_var(--accent),0_0_1rem_var(--accent)]"
        />
        <span className="sr-only">Current role</span>
      </span>
    )
  }

  return (
    <span
      aria-hidden
      className={`${position} rounded-full border-[3px] border-accent ${
        status === 'past' ? 'bg-accent' : 'bg-ground'
      }`}
    />
  )
}

function TimelineEntry({ role }: { role: Role }) {
  const { company, title, logo, location, dates } = role

  return (
    <li className="relative pl-9">
      <TimelineNode dates={dates} />
      <div className="reveal flex items-center gap-4 rounded-2xl border border-transparent bg-surface p-5 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-accent sm:gap-5">
        <CompanyLogo company={company} logo={logo} />
        <div className="flex min-w-0 grow flex-wrap items-center justify-between gap-x-6 gap-y-0.5">
          <div className="min-w-0">
            <h3 className="font-display text-xl">{company}</h3>
            <p className="mt-1.5 font-medium">{title}</p>
            <p className="text-muted">{location}</p>
          </div>
          <p className="text-muted">{formatRange(dates)}</p>
        </div>
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="relative">
        <div aria-hidden className="absolute inset-y-0 left-[7px] w-0.5 bg-line">
          <div className="timeline-fill size-full bg-accent" />
        </div>
        <ol className="grid grid-cols-1 gap-4">
          {roles.map((role) => (
            <TimelineEntry key={role.company} role={role} />
          ))}
        </ol>
      </div>
    </Section>
  )
}
