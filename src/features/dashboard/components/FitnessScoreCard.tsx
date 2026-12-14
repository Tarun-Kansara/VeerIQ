import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { sampleFitnessScore } from '../data'

export function FitnessScoreCard() {
  const radius = 43
  const circumference = 2 * Math.PI * radius
  const offset =
    circumference - (sampleFitnessScore.score / 100) * circumference

  return (
    <Card
      as="article"
      className="relative flex min-h-64 flex-col justify-between overflow-hidden border-lime/15 bg-gradient-to-br from-lime/[0.07] via-surface to-surface"
    >
      <div aria-hidden="true" className="absolute -right-14 -top-20 size-48 rounded-full bg-lime/5 blur-3xl" />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">
            FITNESS SCORE
          </p>
          <Badge className="mt-3" tone="lime">
            SAMPLE DATA
          </Badge>
        </div>
        <div
          aria-label={`Fitness score ${sampleFitnessScore.score} out of 100`}
          className="relative grid size-28 shrink-0 place-items-center"
          role="img"
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              fill="none"
              r={radius}
              stroke="currentColor"
              strokeOpacity="0.14"
              strokeWidth="7"
            />
            <circle
              cx="50"
              cy="50"
              fill="none"
              r={radius}
              stroke="currentColor"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              strokeWidth="7"
              className="text-lime"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <span className="text-center">
            <span className="block text-3xl font-semibold leading-none text-copy">
              {sampleFitnessScore.score}
            </span>
            <span className="mt-1 block text-[10px] text-muted">/ 100</span>
          </span>
        </div>
      </div>

      <div className="relative mt-2">
        <h2 className="text-xl font-semibold text-copy">
          {sampleFitnessScore.level} foundation
        </h2>
        <p className="mt-1 text-xs text-muted">
          Last assessment · {sampleFitnessScore.lastAssessment}
        </p>
        <Link
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lime transition hover:text-lime-bright"
          to="/assessment/results"
        >
          View report
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </Card>
  )
}
