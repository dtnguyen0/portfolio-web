export interface Project {
  name: string
  /** One sentence on what it is, then one on how it works at a high level. */
  summary: string
  /** Names from techIcons.ts, so each one shows its logo. */
  stack: string[]
}

/** Shown in this order, strongest first. */
export const projects: Project[] = [
  {
    name: 'Sharded Paxos Key-Value Store',
    summary:
      'A distributed key-value store that stays available when servers fail. Data is split across groups of replicas that use Paxos to agree on the order of every request.',
    stack: ['Go'],
  },
  {
    name: 'Gigaflow',
    summary:
      'A deployment of the Gigaflow virtual switch cache that runs on ordinary CPUs. It moves traffic between virtual machines through Open vSwitch and DPDK to study how packets are processed at high speed.',
    stack: ['C', 'Linux'],
  },
  {
    name: 'Network File Server',
    summary:
      'A multi-threaded file server that lets many clients read and write files over a network. Each request runs on its own thread, with locking that keeps files correct under heavy load.',
    stack: ['C++', 'Python'],
  },
  {
    name: 'Trading Bot',
    summary:
      'A NASDAQ trading bot that uses market news and machine learning to decide when to buy and sell. It scores headlines, forecasts the market and backtests each strategy on historical data.',
    stack: [
      'C++',
      'Python',
      'Hugging Face',
      'PyTorch',
      'Pandas',
      'NumPy',
      'FastAPI',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Tailwind CSS',
    ],
  },
  {
    name: 'Virtual Memory Pager',
    summary:
      'The part of an operating system kernel that gives each process its own virtual memory. It handles page faults, shares pages between processes until one changes them, and moves less-used pages to disk when memory fills up.',
    stack: ['C++', 'Python'],
  },
  {
    name: 'Multiprocessor Thread Library',
    summary:
      'A thread library that lets programs run many tasks at once across multiple CPUs. It provides threads, mutexes and condition variables, and handles switching between threads and waking idle CPUs.',
    stack: ['C++', 'Python'],
  },
  {
    name: 'GSGEDM',
    summary:
      'The backend for a subscription video streaming platform. It handles sign-in and subscriptions, and makes sure only paying members can watch.',
    stack: ['TypeScript', 'AWS', 'DynamoDB', 'PostgreSQL'],
  },
  {
    name: 'ConnectU',
    summary:
      'A job feed of fair-chance employers for people with a criminal record. It gathers listings from several job boards on a schedule, removes old and duplicate ones, and links each to proof that the job is fair-chance.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Playwright', 'GitHub Actions'],
  },
  {
    name: 'Search Engine',
    summary:
      'A search engine for Wikipedia pages, similar to Google. A MapReduce pipeline builds the index, then several servers search it in parallel and rank pages by how well they match and how important they are.',
    stack: ['Python', 'Flask', 'SQL', 'HTML', 'CSS'],
  },
  {
    name: 'Habitat AI',
    summary:
      'An AI tool that turns any topic into a knowledge graph you can keep expanding. AI agents generate related topics as you explore, and a Chrome extension lets you start from any web page.',
    stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Instagram Clone',
    summary:
      'A full-stack photo sharing app modeled on Instagram. Users can sign in, share posts, and like and comment on them, all through a REST API.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'Flask', 'SQL', 'AWS'],
  },
  {
    name: 'Ineedio',
    summary:
      'A competitive internship tracker for students. Users log their applications, follow their own statistics and climb a leaderboard ranked by how many they have sent.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  },
  {
    name: 'Spotify Analysis',
    summary:
      'A breakdown of your Spotify listening history. It finds your most-played artists, genres, songs and eras, then uses them to recommend new music.',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    name: 'Portfolio Website',
    summary:
      "The website you're looking at right now! It brings my experience, projects and skills together in one place.",
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
  },
]
