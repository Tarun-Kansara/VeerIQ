import { Activity, Dumbbell, Home, TrendingUp, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Home', path: '/home', icon: Home, end: true },
  { label: 'Assess', path: '/assessment', icon: Activity },
  { label: 'Plan', path: '/workout-plan', icon: Dumbbell },
  { label: 'Progress', path: '/progress', icon: TrendingUp },
  { label: 'Profile', path: '/profile', icon: UserRound },
]

export function BottomNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink-950/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_32px_rgb(0_0_0_/_24%)] backdrop-blur-xl"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-5 px-2">
        {navigationItems.map(({ end, icon: Icon, label, path }) => (
          <NavLink
            aria-label={label}
            className={({ isActive }) =>
              `flex min-h-[4.25rem] flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors sm:text-xs ${
                isActive
                  ? 'text-lime'
                  : 'text-muted hover:text-copy'
              }`
            }
            end={end}
            key={path}
            to={path}
          >
            <Icon aria-hidden="true" size={19} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
