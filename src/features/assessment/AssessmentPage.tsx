import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Play,
  RotateCcw,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { AssessmentHistory } from './components/AssessmentHistory'
import { AssessmentProgress } from './components/AssessmentProgress'
import { AssessmentTestCard } from './components/AssessmentTestCard'
import { SafetyGuidelines } from './components/SafetyGuidelines'
import { assessmentTests } from './data'
import type {
  AssessmentHistoryItem,
  AssessmentTestId,
} from './data'
import { sampleAssessmentHistory } from './data'
import { DashboardShell } from '../dashboard/components/DashboardShell'

type AssessmentScreen = 'selection' | 'preparation' | 'running' | 'complete'
type AssessmentMode = 'individual' | 'complete'

function getTest(testId: AssessmentTestId) {
  const test = assessmentTests.find((item) => item.id === testId)
  if (!test) {
    throw new Error(`Unknown assessment test: ${testId}`)
  }
  return test
}

function SafetyNotice() {
  return (
    <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-4 text-xs leading-5 text-muted">
      No camera, movement tracking, or AI scoring is active. Follow the
      instructions at your own pace and stop if you feel unwell.
    </div>
  )
}

export function AssessmentPage() {
  const navigate = useNavigate()
  const [screen, setScreen] = useState<AssessmentScreen>('selection')
  const [mode, setMode] = useState<AssessmentMode>('individual')
  const [queue, setQueue] = useState<AssessmentTestId[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [completedTestIds, setCompletedTestIds] = useState<AssessmentTestId[]>(
    [],
  )
  const [history, setHistory] = useState<AssessmentHistoryItem[]>(() =>
    sampleAssessmentHistory.map((item) => ({ ...item })),
  )

  const activeTestId = queue[currentIndex]
  const activeTest = activeTestId ? getTest(activeTestId) : null
  const totalDuration = assessmentTests.reduce(
    (total, test) => total + test.durationMinutes,
    0,
  )

  function startIndividualTest(testId: AssessmentTestId) {
    setMode('individual')
    setQueue([testId])
    setCurrentIndex(0)
    setCompletedTestIds([])
    setScreen('preparation')
  }

  function startCompleteAssessment() {
    setMode('complete')
    setQueue(assessmentTests.map((test) => test.id))
    setCurrentIndex(0)
    setCompletedTestIds([])
    setScreen('preparation')
  }

  function returnToSelection() {
    setQueue([])
    setCurrentIndex(0)
    setCompletedTestIds([])
    setScreen('selection')
  }

  function completeActiveTest() {
    if (!activeTestId || !activeTest) {
      throw new Error('Cannot complete an assessment without an active test.')
    }

    const updatedCompletedTests = [...completedTestIds, activeTestId]
    setCompletedTestIds(updatedCompletedTests)

    if (currentIndex < queue.length - 1) {
      setCurrentIndex((index) => index + 1)
      setScreen('preparation')
      return
    }

    const date = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).format(new Date())
    const isCompleteAssessment = mode === 'complete'

    setHistory((items) => [
      {
        id: `prototype-${Date.now()}`,
        date,
        name: isCompleteAssessment ? 'Complete assessment' : activeTest.name,
        result: isCompleteAssessment
          ? `${updatedCompletedTests.length} tests marked complete · no score`
          : 'Marked complete · no result calculated',
        sample: false,
      },
      ...items,
    ])
    setScreen('complete')
  }

  if ((screen === 'preparation' || screen === 'running') && !activeTest) {
    throw new Error('Assessment session is missing its active test.')
  }

  return (
    <DashboardShell>
      {screen === 'selection' ? (
        <div className="space-y-8 sm:space-y-10">
          <section className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <Badge className="mb-4" tone="cyan">
                ASSESSMENT CENTER
              </Badge>
              <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
                Fitness assessment
              </h1>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Choose an individual test or move through the full assessment
                battery at your own pace.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                className="w-full sm:w-auto"
                onClick={() => navigate('/assessment/results')}
                variant="secondary"
              >
                View demo results
              </Button>
              <Button
                className="w-full sm:w-auto"
                onClick={startCompleteAssessment}
              >
                <Play aria-hidden="true" className="mr-2" size={16} />
                Start complete assessment
              </Button>
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card as="div" className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-lime/15 bg-lime/10 text-lime">
                <ClipboardCheck aria-hidden="true" size={19} />
              </span>
              <div>
                <p className="text-lg font-semibold text-copy">
                  {assessmentTests.length} tests
                </p>
                <p className="text-xs text-muted">Assessment battery</p>
              </div>
            </Card>
            <Card as="div" className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-cyan/15 bg-cyan/10 text-cyan">
                <Clock3 aria-hidden="true" size={19} />
              </span>
              <div>
                <p className="text-lg font-semibold text-copy">
                  ~{totalDuration} min
                </p>
                <p className="text-xs text-muted">Estimated full session</p>
              </div>
            </Card>
            <Card as="div" className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-raised text-muted">
                <CheckCircle2 aria-hidden="true" size={19} />
              </span>
              <div>
                <p className="text-lg font-semibold text-copy">
                  Sample-based
                </p>
                <p className="text-xs text-muted">No AI scores generated</p>
              </div>
            </Card>
          </div>

          <SafetyGuidelines />

          <section>
            <div className="mb-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted">
                PICK A TEST
              </p>
              <h2 className="mt-1 text-xl font-semibold text-copy">
                Individual assessments
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {assessmentTests.map((test) => (
                <AssessmentTestCard
                  key={test.id}
                  onStart={startIndividualTest}
                  test={test}
                />
              ))}
            </div>
          </section>

          <AssessmentHistory history={history} />
        </div>
      ) : null}

      {screen === 'preparation' && activeTest ? (
        <div className="mx-auto max-w-3xl space-y-7">
          <Button
            className="-ml-3"
            onClick={returnToSelection}
            variant="ghost"
          >
            <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
            Back to tests
          </Button>

          <section>
            <Badge className="mb-4" tone="lime">
              TEST PREPARATION
            </Badge>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
                  {activeTest.name}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
                  {activeTest.description}
                </p>
              </div>
              <Badge>
                <Clock3 aria-hidden="true" className="mr-1.5" size={13} />
                {activeTest.duration}
              </Badge>
            </div>
          </section>

          <Card as="div">
            <AssessmentProgress
              completedTestIds={completedTestIds}
              currentIndex={currentIndex}
              testIds={queue}
            />
          </Card>

          <Card as="section">
            <h2 className="text-lg font-semibold text-copy">How to prepare</h2>
            <p className="mt-1 text-sm text-muted">
              Equipment: {activeTest.equipment}
            </p>
            <ol className="mt-5 space-y-3">
              {activeTest.instructions.map((instruction, index) => (
                <li className="flex gap-3 text-sm leading-6 text-muted" key={instruction}>
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-line bg-ink-950/40 text-xs font-medium text-lime">
                    {index + 1}
                  </span>
                  {instruction}
                </li>
              ))}
            </ol>
          </Card>

          <SafetyGuidelines />
          <SafetyNotice />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              onClick={() =>
                navigate(`/assessment/camera/${activeTest.id}`)
              }
              variant="secondary"
            >
              <Camera aria-hidden="true" className="mr-2" size={16} />
              Open camera preview
            </Button>
            <Button onClick={() => setScreen('running')}>
              Begin test
              <ArrowRight aria-hidden="true" className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      ) : null}

      {screen === 'running' && activeTest ? (
        <div className="mx-auto max-w-3xl space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge tone="cyan">
              {mode === 'complete'
                ? `TEST ${currentIndex + 1} OF ${queue.length}`
                : 'INDIVIDUAL TEST'}
            </Badge>
            <Button
              onClick={() => setScreen('preparation')}
              variant="ghost"
            >
              <ArrowLeft aria-hidden="true" className="mr-2" size={15} />
              Instructions
            </Button>
          </div>

          <Card as="div">
            <AssessmentProgress
              completedTestIds={completedTestIds}
              currentIndex={currentIndex}
              testIds={queue}
            />
          </Card>

          <Card as="section" className="border-lime/20">
            <p className="text-xs font-semibold tracking-[0.15em] text-lime">
              {mode === 'complete' ? 'ASSESSMENT IN PROGRESS' : 'TEST IN PROGRESS'}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-copy">
              {activeTest.name}
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              {activeTest.description}
            </p>
            <div className="mt-6 rounded-xl border border-line bg-ink-950/40 p-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-copy">
                PROTOTYPE SESSION
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Perform the test safely and record any measurements yourself.
                Select the button below when you are finished. No camera,
                movement tracking, timer, or performance calculation is active.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button onClick={returnToSelection} variant="secondary">
                Cancel assessment
              </Button>
              <Button onClick={completeActiveTest}>
                {mode === 'complete' && currentIndex < queue.length - 1
                  ? 'Mark complete & continue'
                  : 'Mark test complete'}
                <CheckCircle2
                  aria-hidden="true"
                  className="ml-2"
                  size={16}
                />
              </Button>
            </div>
          </Card>
        </div>
      ) : null}

      {screen === 'complete' ? (
        <section className="mx-auto max-w-2xl space-y-7">
          <Badge tone="lime">
            <CheckCircle2 aria-hidden="true" className="mr-1.5" size={14} />
            SESSION COMPLETE
          </Badge>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
              {mode === 'complete'
                ? 'Assessment marked complete.'
                : 'Test marked complete.'}
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              {completedTestIds.length} of {queue.length} test
              {queue.length === 1 ? '' : 's'} marked complete. No score or
              measurement has been calculated.
            </p>
          </div>
          <Card as="div">
            <h2 className="font-semibold text-copy">Session summary</h2>
            <ul className="mt-4 space-y-3">
              {completedTestIds.map((testId) => (
                <li className="flex items-center gap-3 text-sm text-muted" key={testId}>
                  <CheckCircle2
                    aria-hidden="true"
                    className="shrink-0 text-lime"
                    size={17}
                  />
                  {getTest(testId).name}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
              Prototype only: progress is not sent to a server and results are
              not AI-generated.
            </p>
          </Card>
          <div className="flex flex-wrap gap-3">
            <Button onClick={returnToSelection}>
              <RotateCcw aria-hidden="true" className="mr-2" size={15} />
              Return to assessments
            </Button>
            <Button
              onClick={() => navigate('/assessment/results')}
              variant="secondary"
            >
              View demo results
              <ArrowRight aria-hidden="true" className="ml-2" size={16} />
            </Button>
            <Button onClick={() => navigate('/home')} variant="secondary">
              <ArrowLeft aria-hidden="true" className="mr-2" size={15} />
              Dashboard
            </Button>
          </div>
        </section>
      ) : null}
    </DashboardShell>
  )
}
