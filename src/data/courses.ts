export interface Course {
  name: string
  code: string
  stack?: string[]
  /** Set while the course is in progress. */
  current?: boolean
}

export const courses: Course[] = [
  { name: 'Data Structures and Algorithms', code: 'EECS 281', stack: ['C++'] },
  { name: 'Operating Systems', code: 'EECS 482 + 408', stack: ['C++', 'Python'] },
  { name: 'Computer Organization', code: 'EECS 370', stack: ['C', 'Assembly'] },
  {
    name: 'Web Systems',
    code: 'EECS 485',
    stack: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  { name: 'Distributed Systems', code: 'EECS 491', stack: ['Go'] },
  {
    name: 'Database Management Systems',
    code: 'EECS 484',
    stack: ['SQL', 'MQL', 'Java', 'JavaScript', 'C++'],
  },
  {
    name: 'Computer Networks',
    code: 'EECS 489',
    stack: ['C', 'C++', 'Python', 'HTML'],
    current: true,
  },
  {
    name: 'Human Centered Software',
    code: 'EECS 497',
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Vercel'],
  },
  { name: 'Logic Design', code: 'EECS 270', stack: ['Verilog', 'ModelSim'] },
  { name: 'Theory of Computation', code: 'EECS 376', current: true },
  { name: 'Discrete Math', code: 'EECS 203' },
  { name: 'Probability Theory', code: 'MATH 425' },
  { name: 'Linear Algebra', code: 'MATH 214' },
  { name: 'Calculus III', code: 'MATH 215' },
]
