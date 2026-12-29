import type { Course } from '../data/courses'
import TechIcon from './TechIcon'

export default function CourseCard({ course }: { course: Course }) {
  const { name, code, stack, current } = course

  return (
    <li className="reveal flex flex-col rounded-xl border border-line bg-ground p-4 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-accent">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
        <span className="font-medium text-accent">{code}</span>
        {current && (
          <span className="rounded-full bg-surface px-2.5 py-0.5 font-medium">Currently taking</span>
        )}
      </div>
      <h5 className="mt-1 leading-snug font-semibold">{name}</h5>
      {stack && (
        <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-3 text-sm text-muted">
          {stack.map((tech) => (
            <li key={tech} className="flex items-center gap-1.5">
              <TechIcon name={tech} className="text-base text-accent" />
              {tech}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
