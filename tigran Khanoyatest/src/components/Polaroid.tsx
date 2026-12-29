import type { ReactNode } from 'react'
import { suspects } from '../data/suspects'
import { t } from '../i18n'

export function Clip({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 52" aria-hidden="true" className={`absolute z-20 h-12 w-5 ${className}`}>
      <path
        d="M5 14v25a5 5 0 0 0 10 0V9a4 4 0 0 0-8 0v27"
        fill="none"
        stroke="#aab4ba"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Портрет подозреваемого. Подпись под снимком заменяет alt. */
export function Polaroid({
  index,
  caption = true,
  className = '',
  children,
}: {
  index: number
  caption?: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <figure className={`relative bg-[#e6ddc8] p-1.5 text-type shadow-[0_8px_18px_rgb(0_0_0/0.5)] ${className}`}>
      {children}
      <img src={suspects[index]} alt="" width={600} height={800} className="aspect-[3/4] w-full object-cover" />
      {caption && (
        <figcaption className="px-0.5 pt-2 pb-1 text-center font-mono text-[0.6875rem] leading-tight font-bold tracking-tighter sm:text-xs">
          {t.dossier.suspect(index + 1)}
        </figcaption>
      )}
    </figure>
  )
}
