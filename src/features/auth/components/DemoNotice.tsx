import type { PropsWithChildren } from 'react'

export function DemoNotice({ children }: PropsWithChildren) {
  return (
    <div className="rounded-xl border border-cyan/20 bg-cyan/5 px-4 py-3 text-xs leading-5 text-cyan">
      {children}
    </div>
  )
}
