import { profile } from '../data/profile'
import CopyEmailButton from './CopyEmailButton'

const links = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Resume', href: profile.resume },
]

export default function Footer() {
  return (
    <footer className="bg-field text-white">
      <div className="page-gutter pt-16 pb-8 md:pt-24">
        <h2 className="font-display text-4xl md:text-6xl">Get in touch</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-5 inline-block text-lg wrap-anywhere underline decoration-white/50 underline-offset-4 hover:decoration-white md:text-2xl"
        >
          {profile.email}
        </a>
        <div className="mt-8">
          <CopyEmailButton className="bg-white text-[#062033] hover:bg-[#cdeafa]" />
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/30 pt-6">
          <ul className="flex flex-wrap gap-x-7">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="inline-block py-2.5 underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  )
}
