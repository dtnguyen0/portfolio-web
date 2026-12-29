import { certifications, skillGroups } from '../data/skills'
import Section from './Section'
import TechIcon from './TechIcon'

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-10">
        {skillGroups.map(({ title, skills }) => (
          <div key={title} className="reveal">
            <h3 className="text-lg font-semibold">{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {skills.map((name) => (
                <li
                  key={name}
                  className="group flex items-center gap-2.5 rounded-full bg-surface py-2 pr-5 pl-4 font-medium transition-colors hover:bg-line"
                >
                  <TechIcon
                    name={name}
                    className="text-xl text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="reveal">
          <h3 className="text-lg font-semibold">Certifications</h3>
          <ul className="mt-5 grid gap-6 sm:grid-cols-3">
            {certifications.map(({ name, badge }) => (
              <li key={name} className="flex items-center gap-4">
                <img src={badge} alt="" loading="lazy" className="size-20 shrink-0 rounded-xl object-contain dark:bg-white dark:p-1.5" />
                <span className="font-medium">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
