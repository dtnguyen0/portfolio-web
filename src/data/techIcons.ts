import type { IconType } from 'react-icons'
import { FaAws, FaJava, FaMicrochip } from 'react-icons/fa6'
import {
  SiAmazondynamodb, SiC, SiCloudflare, SiCplusplus, SiCss3, SiFastapi, SiFlask, SiGit, SiGithubactions, SiGo,
  SiHtml5, SiHuggingface, SiJavascript, SiLinux, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv, SiPandas,
  SiPostgresql, SiPython, SiPytorch, SiReact, SiStripe, SiSupabase, SiTailwindcss, SiTypescript,
} from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import assembly from '../assets/assembly.webp'
import boost from '../assets/boost.webp'
import matlab from '../assets/matlab.webp'
import matplotlib from '../assets/matplotlib.webp'
import modelsim from '../assets/modelsim.webp'
import mongodb from '../assets/mongodb.webp'
import playwright from '../assets/playwright.webp'
import sql from '../assets/sql.webp'
import vercel from '../assets/vercel.webp'

/**
 * Icons by technology name: a react-icons component, or the URL of a logo with
 * a transparent background. Anything missing here is shown as text only.
 */
export const techIcons: Partial<Record<string, IconType | string>> = {
  'C++': SiCplusplus,
  C: SiC,
  Python: SiPython,
  Go: SiGo,
  Java: FaJava,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  SQL: sql,
  MATLAB: matlab,
  Assembly: assembly,
  Verilog: FaMicrochip,
  PostgreSQL: SiPostgresql,
  MongoDB: mongodb,
  MQL: mongodb,
  DynamoDB: SiAmazondynamodb,
  Supabase: SiSupabase,
  Git: SiGit,
  'GitHub Actions': SiGithubactions,
  Linux: SiLinux,
  AWS: FaAws,
  Azure: VscAzure,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Node.js': SiNodedotjs,
  FastAPI: SiFastapi,
  Flask: SiFlask,
  PyTorch: SiPytorch,
  OpenCV: SiOpencv,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  Matplotlib: matplotlib,
  'Hugging Face': SiHuggingface,
  Playwright: playwright,
  Boost: boost,
  HTML: SiHtml5,
  CSS: SiCss3,
  'React.js': SiReact,
  ModelSim: modelsim,
  Vercel: vercel,
  Cloudflare: SiCloudflare,
  Stripe: SiStripe,
  'Tailwind CSS': SiTailwindcss,
}
