import { ArrowRight, Clock3, Dumbbell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { sampleWorkout } from '../data'

export function RecommendedWorkoutCard() {
  return (
    <Card
      as="section"
      className="flex h-full flex-col justify-between border-cyan/15 bg-gradient-to-br from-cyan/[0.06] to-surface"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="grid size-11 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
            <Dumbbell aria-hidden="true" size={20} />
          </div>
          <Badge tone="cyan">SAMPLE PLAN</Badge>
        </div>
        <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-muted">
          RECOMMENDED WORKOUT
        </p>
        <h2 className="mt-2 text-xl font-semibold text-copy">
          {sampleWorkout.name}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted">
          {sampleWorkout.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Clock3 aria-hidden="true" size={14} />
            {sampleWorkout.duration}
          </span>
          <Badge>{sampleWorkout.difficulty}</Badge>
        </div>
      </div>
      <Link
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-lime bg-lime px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-lime-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        to="/workout-plan"
      >
        Start workout
        <ArrowRight aria-hidden="true" className="ml-2" size={16} />
      </Link>
    </Card>
  )
}
