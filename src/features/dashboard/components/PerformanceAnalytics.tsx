import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { sampleFitnessTrend, sampleWeeklyActivity } from '../data'

const tooltipStyle = {
  backgroundColor: '#11191a',
  border: '1px solid #263132',
  borderRadius: '12px',
  color: '#f3f7f5',
  fontSize: '12px',
}

function WeeklyActivityChart() {
  const [metric, setMetric] = useState<'minutes' | 'steps'>('minutes')

  return (
    <Card as="section" className="h-full min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            THIS WEEK
          </p>
          <h3 className="mt-1 text-lg font-semibold text-copy">
            Weekly activity
          </h3>
        </div>
        <div
          aria-label="Weekly activity metric"
          className="flex rounded-lg border border-line bg-ink-950/40 p-1"
          role="group"
        >
          <Button
            aria-pressed={metric === 'minutes'}
            className={`min-h-8 rounded-md px-2.5 py-1 text-xs ${
              metric === 'minutes' ? 'bg-lime text-ink-950' : 'text-muted'
            }`}
            onClick={() => setMetric('minutes')}
            variant="ghost"
          >
            Minutes
          </Button>
          <Button
            aria-pressed={metric === 'steps'}
            className={`min-h-8 rounded-md px-2.5 py-1 text-xs ${
              metric === 'steps' ? 'bg-lime text-ink-950' : 'text-muted'
            }`}
            onClick={() => setMetric('steps')}
            variant="ghost"
          >
            Steps
          </Button>
        </div>
      </div>

      <div className="mt-5 h-56 w-full" role="img" aria-label="Weekly activity chart">
        <ResponsiveContainer height="100%" width="100%">
          <BarChart
            accessibilityLayer
            data={sampleWeeklyActivity}
            margin={{ top: 8, right: 4, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#263132"
              strokeDasharray="3 5"
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="day"
              tick={{ fill: '#9aa9a6', fontSize: 11 }}
              tickLine={false}
            />
            <YAxis
              axisLine={false}
              domain={[0, metric === 'steps' ? 12000 : 80]}
              tick={{ fill: '#71817e', fontSize: 10 }}
              tickFormatter={(value: number) =>
                metric === 'steps' ? `${Math.round(value / 1000)}k` : String(value)
              }
              tickLine={false}
              width={38}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              cursor={{ fill: 'rgba(255,255,255,0.035)' }}
              formatter={(value) => [
                `${value} ${metric === 'steps' ? 'steps' : 'min'}`,
                metric === 'steps' ? 'Steps' : 'Active time',
              ]}
              labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
            />
            <Bar
              dataKey={metric}
              fill={metric === 'steps' ? '#62d7e5' : '#c4f34b'}
              maxBarSize={26}
              name={metric === 'steps' ? 'Steps' : 'Active time'}
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        Sample activity · Hover or focus bars for details
      </p>
    </Card>
  )
}

function FitnessImprovementChart() {
  const [weeks, setWeeks] = useState<4 | 6>(6)
  const trend = sampleFitnessTrend.slice(-weeks)

  return (
    <Card as="section" className="h-full min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            ASSESSMENT TREND
          </p>
          <h3 className="mt-1 text-lg font-semibold text-copy">
            Fitness improvement
          </h3>
        </div>
        <div
          aria-label="Fitness trend range"
          className="flex rounded-lg border border-line bg-ink-950/40 p-1"
          role="group"
        >
          {([4, 6] as const).map((range) => (
            <Button
              aria-pressed={weeks === range}
              className={`min-h-8 rounded-md px-2.5 py-1 text-xs ${
                weeks === range ? 'bg-cyan text-ink-950' : 'text-muted'
              }`}
              key={range}
              onClick={() => setWeeks(range)}
              variant="ghost"
            >
              {range} weeks
            </Button>
          ))}
        </div>
      </div>

      <div
        aria-label="Fitness score improvement chart"
        className="mt-5 h-56 w-full"
        role="img"
      >
        <ResponsiveContainer height="100%" width="100%">
          <LineChart
            accessibilityLayer
            data={trend}
            margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#263132"
              strokeDasharray="3 5"
              vertical={false}
            />
            <XAxis
              axisLine={false}
              dataKey="week"
              tick={{ fill: '#9aa9a6', fontSize: 10 }}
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
        Sample assessment scores · Select a range or explore the points
      </p>
    </Card>
  )
}

export function PerformanceAnalytics() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-muted">
            YOUR TRENDS
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Performance analytics
          </h2>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <WeeklyActivityChart />
        <FitnessImprovementChart />
      </div>
    </section>
  )
}
