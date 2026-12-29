import { useEffect, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
]
const sectionIds = links.map(({ id }) => id)

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled()
  const solid = scrolled || menuOpen

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const items = (
    <>
      {links.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
            className="relative block py-2.5 font-medium after:absolute after:bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100 max-md:after:hidden max-md:aria-[current]:text-accent"
          >
            {label}
          </a>
        </li>
      ))}
      <li>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener"
          onClick={() => setMenuOpen(false)}
          className="block rounded-full border border-current px-5 py-2 font-medium transition-colors hover:bg-current/10 max-md:my-2 max-md:text-center"
        >
          Resume
        </a>
      </li>
    </>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-300 ${
        solid ? 'bg-ground text-ink shadow-[0_1px_0_var(--line)]' : 'text-white'
      }`}
    >
      <a
        href="#main"
        className="absolute left-4 -top-20 z-10 rounded-md bg-ground px-4 py-2 text-ink focus:top-3"
      >
        Skip to content
      </a>

      <div className="page-gutter flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className={`font-display text-lg transition-[color,text-shadow] duration-300 hover:[text-shadow:0_0_0.4em_currentColor,0_0_1.2em_currentColor] ${
            solid ? 'hover:text-accent' : 'hover:text-[#74cbf4]'
          }`}
        >
          {profile.name}
        </a>
        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="Main" className="max-md:hidden">
            <ul className="flex items-center gap-7">{items}</ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full text-xl md:hidden"
          >
            {menuOpen ? <FaXmark aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </div>

      {/* Animating grid rows from 0fr to 1fr slides the menu open at its natural height. */}
      <nav
        id="mobile-menu"
        aria-label="Main"
        inert={!menuOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <ul className="page-gutter pb-4 text-lg">{items}</ul>
        </div>
      </nav>

      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
    </header>
  )
}
