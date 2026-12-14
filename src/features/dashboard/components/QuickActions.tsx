import {
  Activity,
  ArrowUpRight,
  Dumbbell,
  MessageCircle,
  Utensils,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../../components/ui/Card'

const actions: {
  label: string
  description: string
  path: string
  icon: LucideIcon
  tone: 'lime' | 'cyan'
}[] = [
  {
    label: 'Start assessment',
    description: 'Check your baseline',
    path: '/assessment',
    icon: Activity,
    tone: 'lime',
  },
  {
    label: "Today's workout",
    description: 'See your training plan',
    path: '/workout-plan',
    icon: Dumbbell,
    tone: 'cyan',
  },
  {
    label: 'Diet plan',
    description: 'Explore nutrition guidance',
    path: '/nutrition',
    icon: Utensils,
    tone: 'lime',
  },
  {
    label: 'AI coach',
    description: 'Open your fitness assistant',
    path: '/assistant',
    icon: MessageCircle,
    tone: 'cyan',
  },
]

export function QuickActions() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">
            YOUR SHORTCUTS
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">Quick actions</h2>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map(({ description, icon: Icon, label, path, tone }) => (
          <Link className="group no-underline" key={path} to={path}>
            <Card className="flex h-full min-h-36 items-start justify-between gap-3 transition duration-200 group-hover:-translate-y-0.5 group-hover:border-lime/30 group-hover:bg-surface-raised group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-lime">
              <div>
                <span
                  className={`grid size-10 place-items-center rounded-xl border ${
                    tone === 'lime'
                      ? 'border-lime/15 bg-lime/10 text-lime'
                      : 'border-cyan/15 bg-cyan/10 text-cyan'
                  }`}
                >
                  <Icon aria-hidden="true" size={19} />
                </span>
                <h3 className="mt-4 font-semibold text-copy">{label}</h3>
                <p className="mt-1 text-xs text-muted">{description}</p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-1 shrink-0 text-muted transition group-hover:text-lime"
                size={16}
              />
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
