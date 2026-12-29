import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'outline' | 'quiet'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2.5 text-center font-semibold transition-colors disabled:opacity-100'

const variants: Record<Variant, string> = {
  primary:
    'bg-blood px-7 py-3 text-bone enabled:hover:bg-bone enabled:hover:text-ink disabled:bg-sheet disabled:text-ash',
  outline: 'border border-ash px-5 py-3 text-bone hover:border-bone hover:bg-bone hover:text-ink',
  quiet: 'py-3 text-ash hover:text-bone',
}

export const buttonClass = (variant: Variant) => `${base} ${variants[variant]}`

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={`${buttonClass(variant)} ${className}`} {...props} />
}
