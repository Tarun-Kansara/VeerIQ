import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-56 size-[34rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-48 top-24 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-line py-6">
          <Link
            aria-label="VeerIQ home"
            className="inline-flex items-center gap-3 text-copy no-underline"
            to="/home"
          >
            <BrandLogo />
          </Link>
          <span className="hidden text-sm text-muted sm:inline">
            Performance, with purpose.
          </span>
        </header>

        <main className="flex flex-1 flex-col py-16 sm:py-24">{children}</main>

        <footer className="border-t border-line py-5 text-xs text-muted">
          VeerIQ <span className="px-1.5 text-line">/</span> Product foundation
        </footer>
      </div>
    </div>
  )
}
