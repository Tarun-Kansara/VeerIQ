import { Quote } from 'lucide-react'
import { Card } from '../../../components/ui/Card'

export function MotivationCard() {
  return (
    <Card
      as="aside"
      className="flex h-full flex-col justify-between border-lime/15 bg-gradient-to-br from-lime/[0.06] to-surface"
    >
      <div>
        <div className="grid size-10 place-items-center rounded-xl border border-lime/15 bg-lime/10 text-lime">
          <Quote aria-hidden="true" size={18} />
        </div>
        <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-muted">
          DAILY MOTIVATION
        </p>
        <blockquote className="mt-3 text-xl font-medium leading-8 text-copy">
          “Consistency turns effort into progress. Show up for yourself today.”
        </blockquote>
      </div>
      <p className="mt-6 text-xs text-muted">A reminder from VeerIQ</p>
    </Card>
  )
}
