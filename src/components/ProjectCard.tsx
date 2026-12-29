import type { Project } from '../data/projects'
import TechIcon from './TechIcon'

export default function ProjectCard({ project }: { project: Project }) {
  const { name, summary, stack } = project

  return (
    <li
      className="flex flex-col rounded-2xl border border-transparent bg-surface p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-accent md:p-8"
    >
      <h3 className="font-display text-2xl">{name}</h3>
      <p className="mt-4 text-muted">{summary}</p>
      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-6 text-sm font-medium">
        {stack.map((tech) => (
          <li key={tech} className="flex items-center gap-1.5">
            <TechIcon name={tech} className="text-xl text-accent" />
            {tech}
          </li>
        ))}
      </ul>
    </li>
  )
}
