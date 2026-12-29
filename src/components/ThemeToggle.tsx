import { TbMoon, TbSun } from 'react-icons/tb'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const Icon = theme === 'dark' ? TbSun : TbMoon

  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event.currentTarget.getBoundingClientRect())}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10"
    >
      <Icon aria-hidden className="text-xl" />
    </button>
  )
}
