import awsBadge from '../assets/aws-cloud-practitioner.webp'
import azureBadge from '../assets/azure-fundamentals.webp'
import isc2Badge from '../assets/isc2-cc.webp'

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: 'Languages',
    skills: [
      'C++',
      'C',
      'Python',
      'Go',
      'Java',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'SQL',
      'MATLAB',
      'Assembly',
      'Verilog',
    ],
  },
  {
    title: 'Technologies',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'DynamoDB',
      'Supabase',
      'Git',
      'GitHub Actions',
      'Linux',
      'AWS',
      'Azure',
      'Tailwind CSS',
      'Vercel',
      'Cloudflare',
      'Stripe',
      'ModelSim',
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      'React',
      'Next.js',
      'Node.js',
      'FastAPI',
      'Flask',
      'PyTorch',
      'Hugging Face',
      'OpenCV',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Playwright',
      'Boost',
    ],
  },
]

export const certifications = [
  { name: 'AWS Cloud Practitioner', badge: awsBadge },
  { name: 'Azure Fundamentals', badge: azureBadge },
  { name: 'ISC2 Certified in Cybersecurity', badge: isc2Badge },
]
