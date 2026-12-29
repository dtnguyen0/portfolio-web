import type { CSSProperties } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import campusSmall from '../assets/campus-small.webp'
import campus from '../assets/campus.webp'
import { profile } from '../data/profile'
import CopyEmailButton from './CopyEmailButton'
import TypedText from './TypedText'

/** Sets the position of an element in the entrance sequence. */
const order = (i: number) => ({ '--i': i }) as CSSProperties

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#04121f] text-white"
    >
      <picture>
        <source media="(max-width: 640px)" srcSet={campusSmall} />
        <img
          src={campus}
          alt="Aerial view of the University of Michigan's North Campus and Lurie Tower"
          fetchPriority="high"
          className="hero-photo absolute inset-0 -z-20 size-full object-cover object-[35%_30%]"
        />
      </picture>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#04121f_8%,#04121fd9_38%,#04121f26_70%,#04121f8c)]"
      />

      <div className="page-gutter pt-28 pb-12 md:pb-16">
        <p className="rise mb-2 text-lg md:mb-3 md:text-2xl" style={order(0)}>
          Hi, my name is
        </p>
        <h1 className="rise font-display text-[clamp(2.75rem,10.5vw,8.5rem)]" style={order(1)}>
          <TypedText text={profile.name} />
        </h1>
        <p className="rise mt-5 max-w-3xl text-lg md:text-2xl md:leading-snug" style={order(2)}>
          {profile.intro}
        </p>
        <p className="rise mt-8 text-white/85 md:text-lg" style={order(3)}>
          Feel free to reach out!{' '}
          <a
            href={`mailto:${profile.email}`}
            className="font-semibold text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
          >
            {profile.email}
          </a>
        </p>
        <div className="rise mt-6 flex flex-wrap items-center gap-3" style={order(4)}>
          <CopyEmailButton className="bg-white text-[#062033] hover:bg-[#cdeafa]" />
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center rounded-full border border-white/60 px-6 font-semibold transition-colors hover:bg-white/15"
          >
            View resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            className="grid size-12 place-items-center rounded-full text-2xl transition-colors hover:bg-white/15"
          >
            <FaGithub aria-hidden />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            className="grid size-12 place-items-center rounded-full text-2xl transition-colors hover:bg-white/15"
          >
            <FaLinkedin aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
