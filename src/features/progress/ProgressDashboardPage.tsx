import { useState } from 'react'
import {
  Activity,
  Award,
  CalendarDays,
  Clock3,
  Dumbbell,
  Ruler,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import {
  demoAchievements,
  demoBodyMeasurements,
  demoFitnessScoreHistory,
  demoPersonalRecords,
  demoProgressMetrics,
  demoWorkoutStatistics,
  type ProgressMetric,
  type ProgressRange,
} from './data'

const tooltipStyle = {
  backgroundColor: '#11191a',
  border: '1px solid #263132',
  borderRadius: '12px',
  color: '#f3f7f5',
  fontSize: '12px',
}

function formatValue(value: number, unit: string) {
  const formatted = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return `${formatted} ${unit}`
}

function DateRangeFilter({
  range,
  onChange,
}: {
  range: ProgressRange
  onChange: (range: ProgressRange) => void
}) {
  return (
    <div
      aria-label="Progress date range"
      className="flex rounded-xl border border-line bg-ink-950/50 p-1"
      role="group"
    >
      {(['weekly', 'monthly'] as const).map((option) => (
        <Button
          aria-pressed={range === option}
          className={`min-h-9 rounded-lg px-3 py-1.5 text-xs ${
            range === option ? 'bg-lime text-ink-950' : 'text-muted'
          }`}
          key={option}
          onClick={() => onChange(option)}
          variant="ghost"
        >
          {option === 'weekly' ? 'Weekly · 6 weeks' : 'Monthly · 6 months'}
        </Button>
      ))}
    </div>
  )
}

function FitnessScoreHistory({ range }: { range: ProgressRange }) {
  const history = demoFitnessScoreHistory[range]
  const firstScore = history[0]?.score ?? 0
  const latestScore = history[history.length - 1]?.score ?? 0
  const change = latestScore - firstScore

  return (
    <Card as="section" aria-label="Fitness score history" className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            FITNESS SCORE HISTORY
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            A steady climb
          </h2>
        </div>
        <div className="text-right">
          <p className="text-3xl font-semibold leading-none text-copy">
            {latestScore}
            <span className="ml-1 text-sm font-medium text-muted">/ 100</span>
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-lime">
            <TrendingUp aria-hidden="true" size={14} />
            +{change} points in this range
          </p>
        </div>
      </div>

      <div
        aria-label={`Fitness score history for the ${
          range === 'weekly' ? 'last 6 weeks' : 'last 6 months'
        }`}
        className="mt-5 h-64 w-full"
        role="img"
      >
        <ResponsiveContainer height="100%" width="100%">
          <LineChart
            accessibilityLayer
            data={history}
            margin={{ top: 10, right: 12, left: -18, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#263132"
              strokeDasharray="3 5"
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="period"
              tick={{ fill: '#9aa9a6', fontSize: 11 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              domain={[60, 100]}
              tick={{ fill: '#71817e', fontSize: 10 }}
              tickLine={false}
              width={34}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`${value} / 100`, 'Fitness score']}
              labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
            />
            <Line
              activeDot={{ r: 6, stroke: '#080d0e', strokeWidth: 3 }}
              dataKey="score"
              dot={{ r: 3, fill: '#62d7e5', strokeWidth: 0 }}
              name="Fitness score"
              stroke="#62d7e5"
              strokeLinecap="round"
              strokeWidth={3}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        Illustrative scores only · Not linked to an assessment
      </p>
    </Card>
  )
}

function MetricTrendChart({
  metric,
  range,
}: {
  metric: ProgressMetric
  range: ProgressRange
}) {
  const series = metric[range]
  const latest = series[series.length - 1]?.value ?? 0
  const values = series.map((point) => point.value)
  const minimum = Math.min(...values)
  const maximum = Math.max(...values)
  const padding = Math.max((maximum - minimum) * 0.2, 0.1)
  const domain: [number, number] = [
    Math.max(0, minimum - padding),
    maximum + padding,
  ]

  return (
    <Card as="section" aria-label={`${metric.title} chart`} className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.12em] text-muted">
            {metric.title.toUpperCase()}
          </p>
          <p className="mt-1 text-2xl font-semibold text-copy">
            {formatValue(latest, metric.unit)}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="mt-1 size-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: metric.color }}
        />
      </div>

      <div
        aria-label={`${metric.title} for the ${
          range === 'weekly' ? 'last 6 weeks' : 'last 6 months'
        }`}
        className="mt-4 h-44 w-full"
        role="img"
      >
        <ResponsiveContainer height="100%" width="100%">
          <LineChart
            accessibilityLayer
            data={series}
            margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#263132"
              strokeDasharray="3 5"
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="period"
              tick={{ fill: '#9aa9a6', fontSize: 10 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              domain={domain}
              tick={{ fill: '#71817e', fontSize: 10 }}
              tickFormatter={(value: number) =>
                Number.isInteger(value) ? String(value) : value.toFixed(1)
              }
              tickLine={false}
              width={38}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [
                formatValue(Number(value), metric.unit),
                metric.title,
              ]}
              labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
            />
            <Line
              activeDot={{ r: 5, stroke: '#080d0e', strokeWidth: 2 }}
              dataKey="value"
              dot={{ r: 2.5, fill: metric.color, strokeWidth: 0 }}
              name={metric.title}
              stroke={metric.color}
              strokeLinecap="round"
              strokeWidth={2.5}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-1 text-[11px] text-muted">
        Demo measurements · Hover or focus points for details
      </p>
    </Card>
  )
}

function BodyMeasurementHistory({ range }: { range: ProgressRange }) {
  const measurements = demoBodyMeasurements[range]

  return (
    <Card as="section" aria-label="Body measurement history" className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            BODY MEASUREMENTS
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Measurement history
          </h2>
        </div>
        <Ruler aria-hidden="true" className="text-cyan" size={20} />
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th className="pb-3 pr-4 font-medium">Date</th>
              <th className="pb-3 pr-4 font-medium">Height</th>
              <th className="pb-3 pr-4 font-medium">Weight</th>
              <th className="pb-3 font-medium">Waist</th>
            </tr>
          </thead>
          <tbody>
            {measurements.map((entry) => (
              <tr className="border-b border-line/70 last:border-0" key={entry.date}>
                <th className="py-3 pr-4 font-medium text-copy" scope="row">
                  {entry.date}
                </th>
                <td className="py-3 pr-4 text-muted">{entry.heightCm} cm</td>
                <td className="py-3 pr-4 text-muted">
                  {entry.weightKg.toFixed(1)} kg
                </td>
                <td className="py-3 text-muted">{entry.waistCm.toFixed(1)} cm</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-muted">
        Sample values for demonstration; no real measurements are included.
      </p>
    </Card>
  )
}

function WorkoutStatistics({ range }: { range: ProgressRange }) {
  const icons = [Dumbbell, Clock3, CalendarDays, Activity] as const

  return (
    <Card as="section" aria-label="Workout statistics">
      <div className="flex items-center gap-2">
        <Activity aria-hidden="true" className="text-lime" size={18} />
        <h2 className="text-lg font-semibold text-copy">Workout statistics</h2>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {demoWorkoutStatistics[range].map((statistic, index) => {
          const Icon = icons[index]

          return (
            <div
              className="rounded-xl border border-line bg-ink-950/40 p-3 sm:p-4"
              key={statistic.label}
            >
              <Icon aria-hidden="true" className="text-cyan" size={17} />
              <p className="mt-3 text-xl font-semibold text-copy">
                {statistic.value}
              </p>
              <p className="mt-1 text-xs font-medium text-copy">
                {statistic.label}
              </p>
              <p className="mt-1 text-[11px] text-muted">{statistic.note}</p>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function PersonalRecords() {
  return (
    <Card as="section" aria-label="Personal records">
      <div className="flex items-center gap-2">
        <Trophy aria-hidden="true" className="text-lime" size={18} />
        <h2 className="text-lg font-semibold text-copy">Personal records</h2>
      </div>
      <ul className="mt-4 divide-y divide-line">
        {demoPersonalRecords.map((record) => (
          <li
            className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
            key={record.label}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-copy">
                {record.label}
              </p>
              <p className="mt-1 text-xs text-muted">{record.date}</p>
            </div>
            <span className="shrink-0 rounded-lg border border-line bg-ink-950/40 px-2.5 py-1.5 text-sm font-semibold text-cyan">
              {record.value}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-muted">
        Sample records · Not measured or verified
      </p>
    </Card>
  )
}

function FitnessAchievements() {
  const icons = [Award, Zap, Dumbbell] as const

  return (
    <section aria-label="Fitness achievements">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            MILESTONES
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Fitness achievements
          </h2>
        </div>
        <Badge tone="cyan">DEMO</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {demoAchievements.map((achievement, index) => {
          const Icon = icons[index]

          return (
            <Card
              as="article"
              className="flex items-start gap-3 p-4 sm:p-5"
              key={achievement.title}
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                <Icon aria-hidden="true" size={19} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-copy">
                  {achievement.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {achievement.description}
                </p>
                <p className="mt-2 text-xs font-semibold text-lime">
                  {achievement.badge}
                </p>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

export function ProgressDashboardPage() {
  const [range, setRange] = useState<ProgressRange>('monthly')
  const weightMetric = demoProgressMetrics.find((metric) => metric.id === 'weight')
  const performanceMetrics = demoProgressMetrics.filter(
    (metric) => metric.id !== 'weight',
  )

  return (
    <DashboardShell>
      <div className="space-y-8 sm:space-y-10">
        <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-cyan">
              PROGRESS TRACKING
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-copy sm:text-4xl">
              Your progress, over time.
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              Follow illustrative fitness scores, measurements, and training
              milestones across different date ranges.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="lime">DEMO DATA</Badge>
            <DateRangeFilter onChange={setRange} range={range} />
          </div>
        </section>

        <div
          aria-live="polite"
          className="text-xs text-muted"
          role="status"
        >
          Showing {range === 'weekly' ? 'the last 6 weeks' : 'the last 6 months'} ·
          All values are illustrative sample data.
        </div>

        <FitnessScoreHistory range={range} />

        <section aria-label="Weight progress and body measurements">
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted">
              BODY MEASUREMENTS
            </p>
            <h2 className="mt-1 text-xl font-semibold text-copy">
              Changes in context
            </h2>
          </div>
          <div className="grid min-w-0 gap-4 xl:grid-cols-2">
            {weightMetric ? (
              <MetricTrendChart metric={weightMetric} range={range} />
            ) : null}
            <BodyMeasurementHistory range={range} />
          </div>
        </section>

        <section aria-label="Fitness test progress">
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted">
              PERFORMANCE TESTS
            </p>
            <h2 className="mt-1 text-xl font-semibold text-copy">
              Fitness test progress
            </h2>
          </div>
          <div className="grid min-w-0 gap-4 md:grid-cols-2">
            {performanceMetrics.map((metric) => (
              <MetricTrendChart key={metric.id} metric={metric} range={range} />
            ))}
          </div>
        </section>

        <section
          aria-label="Training summary and personal records"
          className="grid gap-4 lg:grid-cols-2"
        >
          <WorkoutStatistics range={range} />
          <PersonalRecords />
        </section>

        <FitnessAchievements />
        <p className="text-center text-xs leading-5 text-muted">
          Progress charts, workout statistics, records, and achievements are
          demo examples and are not linked to an account, assessment, or sensor.
        </p>
      </div>
    </DashboardShell>
  )
}
