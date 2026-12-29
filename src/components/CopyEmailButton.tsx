import { useEffect, useState } from 'react'
import { FaCheck, FaRegCopy } from 'react-icons/fa6'
import { profile } from '../data/profile'

export default function CopyEmailButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      // Clipboard access can be denied, so open the visitor's mail app instead.
      window.location.href = `mailto:${profile.email}`
    }
  }

  const Icon = copied ? FaCheck : FaRegCopy

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-semibold transition-colors ${className}`}
    >
      <Icon aria-hidden />
      <span aria-live="polite">{copied ? 'Email copied' : 'Copy my email'}</span>
    </button>
  )
}
