import { Bell, Check, X } from 'lucide-react'
import { useState } from 'react'
import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../../../components/layout/BrandLogo'
import { ProfileAvatar } from '../../../components/ui/ProfileAvatar'
import { BottomNavigation } from './BottomNavigation'
import { useDashboardIdentity } from '../useDashboardIdentity'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) {
    return 'Good morning'
  }
  if (hour < 18) {
    return 'Good afternoon'
  }
  return 'Good evening'
}

function NotificationButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close notifications' : 'Open notifications'}
        className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-muted transition hover:border-muted/50 hover:text-copy focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <Bell aria-hidden="true" size={18} />
      </button>
      {isOpen ? (
        <section
          aria-label="Notifications"
          className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-4 shadow-card"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold text-copy">Notifications</h2>
            <button
              aria-label="Close notifications"
              className="rounded-md p-1 text-muted hover:text-copy focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
              onClick={() => setIsOpen(false)}
              type="button"
            >
              <X aria-hidden="true" size={17} />
            </button>
          </div>
          <div className="mt-4 flex gap-3 rounded-xl border border-line bg-ink-950/40 p-3">
            <Check aria-hidden="true" className="mt-0.5 shrink-0 text-lime" size={17} />
            <p className="text-sm leading-5 text-muted">
              You&apos;re all caught up. New activity will appear here.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  )
}

export function DashboardShell({ children }: PropsWithChildren) {
  const { image, name } = useDashboardIdentity()

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 -top-56 size-[32rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-52 top-24 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-7 lg:px-10">
        <header className="flex items-center justify-between gap-3 border-b border-line py-4 sm:py-5">
          <Link aria-label="VeerIQ home" className="no-underline" to="/home">
            <BrandLogo />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <p className="hidden text-right text-sm text-muted sm:block">
              {getGreeting()},{' '}
              <span className="font-semibold text-copy">
                {name.split(/\s+/)[0]}
              </span>
            </p>
            <NotificationButton />
            <Link
              aria-label={`Open ${name}'s profile`}
              className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              to="/profile"
            >
              <ProfileAvatar image={image} name={name} />
            </Link>
          </div>
        </header>

        <main className="flex-1 pb-28 pt-7 sm:pb-32 sm:pt-9">{children}</main>
      </div>
      <BottomNavigation />
    </div>
  )
}
