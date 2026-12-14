import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'aside' | 'section' | 'div'
}

export function Card({
  as: Element = 'section',
  children,
  className = '',
  ...props
}: CardProps) {
  return (
    <Element
      className={`rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </Element>
  )
}
