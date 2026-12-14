import type { HTMLAttributes } from 'react'

type BadgeTone = 'lime' | 'cyan' | 'neutral'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

const toneClasses: Record<BadgeTone, string> = {
  lime: 'border-lime/20 bg-lime/10 text-lime',
  cyan: 'border-cyan/20 bg-cyan/10 text-cyan',
  neutral: 'border-line bg-surface-raised text-muted',
}

export function Badge({
  children,
  className = '',
  tone = 'neutral',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${toneClasses[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
