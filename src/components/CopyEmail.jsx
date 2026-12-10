import { useState } from 'react'
import { LuCheck, LuCopy } from 'react-icons/lu'
import { copyText, email } from '../lib/utils.js'

// variant "inline": email text + copy icon.  variant "button": big accent button.
export default function CopyEmail({ variant = 'inline' }) {
  const [copied, setCopied] = useState(false)
  const address = email()

  const onCopy = async () => {
    if (await copyText(address)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } else {
      window.location.href = `mailto:${address}`
    }
  }

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-on-accent transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        {copied ? <LuCheck className="size-4" /> : <LuCopy className="size-4" />}
        {copied ? 'Email copied' : 'Copy email'}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-ink"
      aria-label={`Copy email address ${address}`}
    >
      {address}
      <span className="text-accent-ink">
        {copied ? <LuCheck className="size-4" /> : <LuCopy className="size-4 opacity-70 group-hover:opacity-100" />}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
