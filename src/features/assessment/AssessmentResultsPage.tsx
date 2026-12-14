import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Download,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import {
  createDemoAssessmentReport,
  demoAssessmentSummary,
  demoImprovementAreas,
  demoPerformanceBreakdown,
  demoStrengths,
  demoTestResults,
} from './resultsData'

const tooltipStyle = {
  backgroundColor: '#11191a',
  border: '1px solid #263132',
  borderRadius: '12px',
  color: '#f3f7f5',
  fontSize: '12px',
}

type ActionFeedback = { kind: 'success' | 'error'; message: string }

function ScoreSummary() {
  const scoreChange =
    demoAssessmentSummary.score - demoAssessmentSummary.previousScore

  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_0.8fr]">
      <Card
        as="section"
        className="relative overflow-hidden border-lime/20 bg-gradient-to-br from-lime/[0.08] via-surface to-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-20 size-64 rounded-full bg-lime/5 blur-3xl"
        />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-lime">
              OVERALL FITNESS SCORE
            </p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-6xl font-semibold tracking-tight text-copy sm:text-7xl">
                {demoAssessmentSummary.score}
              </span>
              <span className="text-lg text-muted">/ 100</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge tone="lime">
                FITNESS LEVEL · {demoAssessmentSummary.fitnessLevel}
              </Badge>
              <span className="text-xs text-muted">
                Sample assessment · {demoAssessmentSummary.lastAssessmentDate}
              </span>
            </div>
          </div>
          <div className="min-w-40 rounded-xl border border-line bg-ink-950/40 p-4">
            <div className="flex items-center gap-2 text-lime">
              <TrendingUp aria-hidden="true" size={17} />
              <span className="text-lg font-semibold">+{scoreChange} pts</span>
            </div>
            <p className="mt-1 text-xs leading-5 text-muted">
              Compared with the previous demo assessment
            </p>
          </div>
        </div>
        <div
          aria-label={`Demo fitness score: ${demoAssessmentSummary.score} out of 100`}
          className="mt-6 h-2 overflow-hidden rounded-full bg-ink-950/70"
          role="img"
        >
          <div
            className="h-full rounded-full bg-lime"
            style={{ width: `${demoAssessmentSummary.score}%` }}
          />
        </div>
      </Card>

      <Card as="section" className="flex flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-muted">
              PREVIOUS ASSESSMENT
            </p>
            <h2 className="mt-1 text-lg font-semibold text-copy">
              Progress comparison
            </h2>
          </div>
          <span className="grid size-10 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
            <TrendingUp aria-hidden="true" size={19} />
          </span>
        </div>
        <div className="mt-5 flex items-end gap-3">
          <div>
            <p className="text-3xl font-semibold text-muted">
              {demoAssessmentSummary.previousScore}
            </p>
            <p className="mt-1 text-xs text-muted">
              {demoAssessmentSummary.previousAssessmentDate}
            </p>
          </div>
          <ArrowRight
            aria-hidden="true"
            className="mb-5 text-cyan"
            size={18}
          />
          <div>
            <p className="text-3xl font-semibold text-copy">
              {demoAssessmentSummary.score}
            </p>
            <p className="mt-1 text-xs text-muted">
              {demoAssessmentSummary.lastAssessmentDate}
            </p>
          </div>
        </div>
        <p className="mt-4 border-t border-line pt-3 text-xs leading-5 text-muted">
          Demo-to-demo comparison only. This is not a change calculated from
          your activity.
        </p>
      </Card>
    </div>
  )
}

function IndividualTestResults() {
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-muted">
            TEST-BY-TEST
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Individual test results
          </h2>
        </div>
        <Badge tone="neutral">Demo dataset</Badge>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {demoTestResults.map((result) => (
          <Card as="article" className="min-w-0" key={result.testId}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-copy">{result.name}</h3>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {result.note}
                </p>
              </div>
              {result.score !== null ? (
                <Badge tone="cyan">{result.score}/100</Badge>
              ) : (
                <Badge tone="neutral">Not scored</Badge>
              )}
            </div>
            <p className="mt-5 text-2xl font-semibold tracking-tight text-lime">
              {result.result}
            </p>
            {result.score !== null ? (
              <div
                aria-label={`${result.name} demo index ${result.score} out of 100`}
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-950/70"
                role="img"
              >
                <div
                  className="h-full rounded-full bg-cyan"
                  style={{ width: `${result.score}%` }}
                />
              </div>
            ) : null}
          </Card>
        ))}
      </div>
    </section>
  )
}

function PerformanceCharts() {
  return (
    <section>
      <div className="mb-4">
        <p className="text-xs font-semibold tracking-[0.15em] text-muted">
          PERFORMANCE BREAKDOWN
        </p>
        <h2 className="mt-1 text-xl font-semibold text-copy">
          A closer look at the demo profile
        </h2>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card as="section" className="min-w-0">
          <div>
            <h3 className="font-semibold text-copy">Fitness profile</h3>
            <p className="mt-1 text-xs text-muted">
              Demo index by area · scale from 0 to 100
            </p>
          </div>
          <div
            aria-label="Radar chart showing sample scores for strength, power, endurance, agility, and core"
            className="mt-4 h-72 w-full"
            role="img"
          >
            <ResponsiveContainer height="100%" width="100%">
              <RadarChart
                accessibilityLayer
                data={demoPerformanceBreakdown}
                outerRadius="68%"
              >
                <PolarGrid stroke="#263132" />
                <PolarAngleAxis
                  dataKey="area"
                  tick={{ fill: '#9aa9a6', fontSize: 11 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: '#71817e', fontSize: 9 }}
                  tickCount={5}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value}/100`, 'Demo index']}
                  labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
                />
                <Radar
                  dataKey="score"
                  fill="#c4f34b"
                  fillOpacity={0.22}
                  name="Demo index"
                  stroke="#c4f34b"
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] leading-5 text-muted">
            Illustrative indices, not measured or AI-generated scores.
          </p>
        </Card>

        <Card as="section" className="min-w-0">
          <div>
            <h3 className="font-semibold text-copy">Test score comparison</h3>
            <p className="mt-1 text-xs text-muted">
              Sample index by test · height and weight are not scored
            </p>
          </div>
          <div
            aria-label="Bar chart comparing demo scores for five fitness tests"
            className="mt-4 h-72 w-full"
            role="img"
          >
            <ResponsiveContainer height="100%" width="100%">
              <BarChart
                accessibilityLayer
                data={demoTestResults.filter(
                  (result) => result.score !== null,
                )}
                layout="vertical"
                margin={{ top: 4, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#263132"
                  strokeDasharray="3 5"
                  vertical
                />
                <XAxis
                  axisLine={false}
                  domain={[0, 100]}
                  tick={{ fill: '#71817e', fontSize: 10 }}
                  tickLine={false}
                  type="number"
                />
                <YAxis
                  axisLine={false}
                  dataKey="chartLabel"
                  tick={{ fill: '#9aa9a6', fontSize: 10 }}
                  tickLine={false}
                  type="category"
                  width={72}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: 'rgba(255,255,255,0.035)' }}
                  formatter={(value) => [`${value}/100`, 'Demo index']}
                  labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
                />
                <Bar
                  dataKey="score"
                  fill="#62d7e5"
                  maxBarSize={22}
                  name="Demo index"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] leading-5 text-muted">
            Demo scores only · hover or focus a bar for details.
          </p>
        </Card>
      </div>
    </section>
  )
}

function InsightCard({
  title,
  items,
  tone,
}: {
  title: string
  items: readonly { label: string; score: number }[]
  tone: 'lime' | 'cyan'
}) {
  const accent = tone === 'lime' ? 'text-lime' : 'text-cyan'
  return (
    <Card as="section">
      <h3 className="font-semibold text-copy">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            className="flex items-center justify-between gap-3"
            key={item.label}
          >
            <span className="text-sm text-muted">{item.label}</span>
            <span className={`text-sm font-semibold ${accent}`}>
              {item.score}/100
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-3 text-[11px] text-muted">
        Sample observations · not personalized
      </p>
    </Card>
  )
}

export function AssessmentResultsPage() {
  const navigate = useNavigate()
  const [actionFeedback, setActionFeedback] = useState<ActionFeedback | null>(
    null,
  )

  function downloadReport() {
    let reportUrl: string | null = null
    let downloadLink: HTMLAnchorElement | null = null
    try {
      const reportBlob = new Blob([createDemoAssessmentReport()], {
        type: 'text/plain;charset=utf-8',
      })
      reportUrl = URL.createObjectURL(reportBlob)
      downloadLink = document.createElement('a')
      downloadLink.href = reportUrl
      downloadLink.download = 'VeerIQ-assessment-results-demo.txt'
      document.body.appendChild(downloadLink)
      downloadLink.click()
      downloadLink.remove()
      window.setTimeout(() => {
        if (reportUrl) {
          URL.revokeObjectURL(reportUrl)
        }
      }, 1000)
      setActionFeedback({
        kind: 'success',
        message: 'Demo report download started. It contains sample data only.',
      })
    } catch {
      downloadLink?.remove()
      if (reportUrl) {
        URL.revokeObjectURL(reportUrl)
      }
      setActionFeedback({
        kind: 'error',
        message: 'Could not create the report download. Try sharing the results instead.',
      })
    }
  }

  async function shareResults() {
    const report = createDemoAssessmentReport()
    const shareData = {
      title: 'VeerIQ Assessment Results (Demo)',
      text: report,
    }

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData)
        setActionFeedback({
          kind: 'success',
          message: 'Demo results shared.',
        })
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }
        setActionFeedback({
          kind: 'error',
          message: 'Could not share results. Try downloading the demo report.',
        })
      }
      return
    }

    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      setActionFeedback({
        kind: 'error',
        message: 'Sharing is not supported here. You can download the demo report instead.',
      })
      return
    }

    try {
      await navigator.clipboard.writeText(report)
      setActionFeedback({
        kind: 'success',
        message: 'Demo results copied to your clipboard.',
      })
    } catch {
      setActionFeedback({
        kind: 'error',
        message: 'Could not copy results. Try downloading the demo report.',
      })
    }
  }

  return (
    <DashboardShell>
      <div className="space-y-8 pb-4 sm:space-y-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Button
              className="-ml-3 mb-4"
              onClick={() => navigate('/assessment')}
              variant="ghost"
            >
              <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
              All assessments
            </Button>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="cyan">ASSESSMENT RESULTS</Badge>
              <Badge tone="neutral">DEMO DATA · NOT PERSONALIZED</Badge>
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
              Your performance snapshot
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              Explore an example assessment report. These values are sample
              data and do not reflect a real test or AI analysis.
            </p>
          </div>
          <Badge tone="neutral">
            <CheckCircle2 aria-hidden="true" className="mr-1.5" size={14} />
            Sample assessment · {demoAssessmentSummary.lastAssessmentDate}
          </Badge>
        </section>

        <div className="rounded-xl border border-cyan/20 bg-cyan/5 px-4 py-3 text-xs leading-5 text-muted">
          Demo data is used throughout this dashboard. No values are sourced
          from your profile, camera, or completed tests.
        </div>

        <ScoreSummary />
        <IndividualTestResults />
        <PerformanceCharts />

        <section>
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.15em] text-muted">
              KEY TAKEAWAYS
            </p>
            <h2 className="mt-1 text-xl font-semibold text-copy">
              Strengths & improvement areas
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <InsightCard
              items={demoStrengths}
              title="Sample strengths"
              tone="lime"
            />
            <InsightCard
              items={demoImprovementAreas}
              title="Sample improvement areas"
              tone="cyan"
            />
          </div>
        </section>

        <Card
          as="section"
          className="border-cyan/20 bg-gradient-to-r from-cyan/[0.06] to-surface"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
              <BrainCircuit aria-hidden="true" size={20} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-copy">
                  AI recommendation preview
                </h2>
                <Badge tone="neutral">AI NOT CONNECTED</Badge>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
                Placeholder only: this demo might highlight steady aerobic
                training and continued strength work. This text is illustrative,
                not generated, personalized, or medical guidance.
              </p>
            </div>
            <Sparkles
              aria-hidden="true"
              className="ml-auto hidden shrink-0 text-cyan sm:block"
              size={19}
            />
          </div>
        </Card>

        <Card as="section" className="border-lime/15">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
              <Target aria-hidden="true" size={20} />
            </span>
            <div>
              <h2 className="font-semibold text-copy">Take your next step</h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                Workout planning and assessment retakes are prototype
                navigation only; this sample report will not be saved as a
                personal result.
              </p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={() => navigate('/workout-plan')}>
              View Workout Plan
              <ArrowRight aria-hidden="true" className="ml-2" size={16} />
            </Button>
            <Button
              onClick={() => navigate('/assessment')}
              variant="secondary"
            >
              Retake Assessment
            </Button>
            <Button onClick={downloadReport} variant="secondary">
              <Download aria-hidden="true" className="mr-2" size={16} />
              Download Report
            </Button>
            <Button onClick={() => void shareResults()} variant="secondary">
              <Share2 aria-hidden="true" className="mr-2" size={16} />
              Share Results
            </Button>
          </div>
          {actionFeedback ? (
            <p
              className={`mt-4 text-sm ${
                actionFeedback.kind === 'error' ? 'text-red-300' : 'text-lime'
              }`}
              role={actionFeedback.kind === 'error' ? 'alert' : 'status'}
            >
              {actionFeedback.message}
            </p>
          ) : null}
        </Card>
      </div>
    </DashboardShell>
  )
}
