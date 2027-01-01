import type { IconType } from 'react-icons'
import { SiAmazon } from 'react-icons/si'
import citi from '../assets/companies/citi.webp'
import n2k from '../assets/companies/n2k.webp'
import resilienx from '../assets/companies/resilienx.webp'
import roadsr from '../assets/companies/roadsr.webp'
import springbrook from '../assets/companies/springbrook.webp'
import michigan from '../assets/michigan-engineering.webp'

export interface Role {
  company: string
  title: string
  /** An image URL or react-icons component. Initials are shown without one. */
  logo?: string | IconType
  location: string
  /** First and last month, as YYYY-MM. */
  dates: { start: string; end: string }
}

/** Newest first. */
export const roles: Role[] = [
  {
    company: 'Amazon',
    title: 'Software Development Engineer Intern',
    logo: SiAmazon,
    location: 'Seattle, WA',
    dates: { start: '2027-05', end: '2027-08' },
  },
  {
    company: 'ResilienX',
    title: 'Software Developer',
    logo: resilienx,
    location: 'Ann Arbor, MI',
    dates: { start: '2027-01', end: '2027-05' },
  },
  {
    company: 'University of Michigan',
    title: 'Research Intern',
    logo: michigan,
    location: 'Ann Arbor, MI',
    dates: { start: '2026-05', end: '2026-12' },
  },
  {
    company: 'Exar North Group',
    title: 'Software Engineer Intern',
    location: 'Princeton, NJ',
    dates: { start: '2026-05', end: '2026-09' },
  },
  {
    company: 'Roadsr',
    title: 'Software Developer',
    logo: roadsr,
    location: 'Ann Arbor, MI',
    dates: { start: '2025-10', end: '2026-01' },
  },
  {
    company: 'N2K',
    title: 'IT Intern',
    logo: n2k,
    location: 'Fulton, MD',
    dates: { start: '2023-11', end: '2024-07' },
  },
  {
    company: 'Creative Information Technology Inc.',
    title: 'Research Intern',
    logo: citi,
    location: 'Falls Church, VA',
    dates: { start: '2023-07', end: '2023-07' },
  },
  {
    company: 'Springbrook High School',
    title: 'IT Intern',
    logo: springbrook,
    location: 'Silver Spring, MD',
    dates: { start: '2023-06', end: '2023-09' },
  },
]
