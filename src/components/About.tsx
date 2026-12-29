import headshot from '../assets/headshot.webp'
import michiganLogo from '../assets/michigan-engineering.webp'
import { courses } from '../data/courses'
import { about, education, profile } from '../data/profile'
import CourseCard from './CourseCard'
import Section from './Section'

export default function About() {
  const [lead, ...rest] = about

  return (
    <Section id="about" title="About">
      <div className="grid items-start gap-8 sm:grid-cols-[minmax(0,1fr)_14rem] md:gap-12">
        <div className="reveal max-w-[62ch] space-y-5 max-sm:order-1">
          <p className="text-xl leading-relaxed md:text-2xl md:leading-normal">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <img
          src={headshot}
          alt={profile.name}
          width={400}
          height={400}
          loading="lazy"
          className="reveal aspect-square w-44 rounded-2xl object-cover sm:w-full"
        />
      </div>

      <div className="mt-12 rounded-2xl bg-surface p-6 md:p-9">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl">{education.school}</h3>
            <p className="mt-2">{education.degree}</p>
          </div>
          <img
            src={michiganLogo}
            alt="Michigan Engineering"
            loading="lazy"
            className="size-20 shrink-0 rounded-xl md:size-24"
          />
        </div>
        <h4 className="mt-7 font-semibold">Coursework</h4>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.code} course={course} />
          ))}
        </ul>
      </div>
    </Section>
  )
}
