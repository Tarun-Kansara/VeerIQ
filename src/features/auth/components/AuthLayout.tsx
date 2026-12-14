import { Link } from 'react-router-dom'
import { BrandLogo } from '../../../components/layout/BrandLogo'
import { Badge } from '../../../components/ui/Badge'

interface AuthLayoutProps {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-52 top-1/4 size-[34rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-52 -top-40 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-line py-5 sm:py-6">
          <Link aria-label="VeerIQ home" className="no-underline" to="/home">
            <BrandLogo />
          </Link>
          <span className="hidden text-xs font-medium tracking-[0.12em] text-muted sm:inline">
            PERFORMANCE, WITH PURPOSE
          </span>
        </header>

        <main className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-12">
          <aside className="hidden min-h-[34rem] flex-col justify-between rounded-3xl border border-line bg-surface/70 p-10 shadow-card backdrop-blur-sm lg:flex">
            <Badge className="w-fit" tone="lime">
              VEERIQ ACCESS
            </Badge>
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-cyan">
                YOUR TRAINING STARTS HERE
              </p>
              <h1 className="max-w-lg text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-copy">
                Make room for your next best.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-muted">
                Sign in to continue, or create a demo profile to explore the
                VeerIQ experience.
              </p>
            </div>
            <p className="text-sm text-muted">
              Measure. Improve. <span className="text-lime">Perform.</span>
            </p>
          </aside>

          <section className="mx-auto w-full max-w-md">{children}</section>
        </main>

        <footer className="border-t border-line py-4 text-center text-xs text-muted">
          Demo mode <span className="px-1.5 text-line">/</span> No real
          authentication or messages
        </footer>
      </div>
    </div>
  )
}
