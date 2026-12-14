import { ArrowRight, Sparkles } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { DashboardShell } from './components/DashboardShell'
import { DailyActivityCard } from './components/DailyActivityCard'
import { FitnessScoreCard } from './components/FitnessScoreCard'
import { MotivationCard } from './components/MotivationCard'
import { QuickActions } from './components/QuickActions'
import { RecommendedWorkoutCard } from './components/RecommendedWorkoutCard'
import { useDashboardIdentity } from './useDashboardIdentity'

const PerformanceAnalytics = lazy(() =>
  import('./components/PerformanceAnalytics').then((module) => ({
    default: module.PerformanceAnalytics,
  })),
)

export function DashboardPage() {
  const { firstName } = useDashboardIdentity()

  return (
    <DashboardShell>
      <div className="space-y-8 sm:space-y-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-cyan sm:hidden">
              Good to see you, {firstName}
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-copy sm:text-4xl">
              Your performance, at a glance.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              A clear snapshot of your movement, training, and progress.
            </p>
          </div>
          <Badge className="gap-1.5" tone="lime">
            <Sparkles aria-hidden="true" size={13} />
            SAMPLE DATA
          </Badge>
        </section>

        <section
          aria-label="Fitness score and daily activity"
          className="grid gap-4 xl:grid-cols-[0.9fr_1.55fr]"
        >
          <FitnessScoreCard />
          <DailyActivityCard />
        </section>

        <QuickActions />

        <section
          aria-label="Recommended workout and motivation"
          className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <RecommendedWorkoutCard />
          <MotivationCard />
        </section>

        <Suspense
          fallback={
            <div
              aria-label="Loading performance analytics"
              className="rounded-2xl border border-line bg-surface p-5 text-sm text-muted"
              role="status"
            >
              Loading performance analytics…
            </div>
          }
        >
          <PerformanceAnalytics />
        </Suspense>

        <div className="flex justify-center">
          <Link
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted transition hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
            to="/progress"
          >
            Explore progress
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </DashboardShell>
  )
}
