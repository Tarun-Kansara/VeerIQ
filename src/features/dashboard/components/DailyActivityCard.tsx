import { Activity, Flame, Footprints } from 'lucide-react'
import { Card } from '../../../components/ui/Card'
import { sampleDailyActivity } from '../data'

const icons = [Footprints, Flame, Activity]

export function DailyActivityCard() {
  return (
    <Card as="section" className="min-h-64">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">
            DAILY ACTIVITY
          </p>
          <h2 className="mt-2 text-xl font-semibold text-copy">Today so far</h2>
        </div>
        <span className="rounded-full border border-line bg-surface-raised px-3 py-1 text-xs text-muted">
          Sample
        </span>
      </div>

      <div className="mt-7 grid grid-cols-3 gap-3">
        {sampleDailyActivity.map((item, index) => {
          const Icon = icons[index]
          return (
            <div
              className="min-w-0 rounded-xl border border-line bg-ink-950/35 p-3 sm:p-4"
              key={item.label}
            >
              <Icon
                aria-hidden="true"
                className={index === 1 ? 'text-cyan' : 'text-lime'}
                size={18}
              />
              <p className="mt-4 truncate text-lg font-semibold tabular-nums text-copy sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] font-medium text-copy sm:text-xs">
                {item.label}
              </p>
              <p className="mt-1 hidden text-[10px] text-muted sm:block">
                {item.note}
              </p>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
