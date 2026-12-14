import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Dumbbell,
  Pause,
  Play,
  RotateCcw,
  Search,
  Target,
  Timer,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import {
  exerciseLibrary,
  getExercise,
  plannedExercises,
  sampleWorkoutPlan,
  weeklyTrainingSchedule,
} from './data'
import type { WorkoutExercise } from './data'
import { useWorkoutHistory } from './useWorkoutHistory'
import type {
  CompletedWorkoutExercise,
  WorkoutCompletion,
} from './WorkoutContext'

type WorkoutView = 'overview' | 'exercise' | 'session' | 'summary'

interface SessionPosition {
  exerciseIndex: number
  setNumber: number
}

interface WorkoutSessionState extends SessionPosition {
  elapsedSeconds: number
  paused: boolean
  repInput: string
  repInputError: string
  completedValues: Record<string, number[]>
  restRemaining: number
  pendingPosition: SessionPosition | null
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function formatCompletionDate(isoDate: string) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(isoDate))
}

function countCompletedSets(completedValues: Record<string, number[]>) {
  return Object.values(completedValues).reduce(
    (total, values) => total + values.length,
    0,
  )
}

function getCompletedExercises(
  completedValues: Record<string, number[]>,
): CompletedWorkoutExercise[] {
  return plannedExercises
    .map((exercise) => ({
      exerciseId: exercise.id,
      name: exercise.name,
      trackingUnit: exercise.trackingUnit,
      trackingValueLabel: exercise.trackingValueLabel,
      completedValues: completedValues[exercise.id] ?? [],
    }))
    .filter((exercise) => exercise.completedValues.length > 0)
}

function ExerciseLibrary({
  onViewExercise,
  searchTerm,
  setSearchTerm,
}: {
  onViewExercise: (exerciseId: string) => void
  searchTerm: string
  setSearchTerm: (value: string) => void
}) {
  const filteredExercises = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) {
      return exerciseLibrary
    }
    return exerciseLibrary.filter((exercise) =>
      [
        exercise.name,
        exercise.category,
        exercise.description,
        ...exercise.targetMuscles,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query),
    )
  }, [searchTerm])

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-muted">
            MOVE LIBRARY
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Exercise library
          </h2>
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search exercises</span>
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            size={16}
          />
          <input
            className="min-h-11 w-full rounded-xl border border-line bg-surface py-2 pl-10 pr-3 text-sm text-copy outline-none transition placeholder:text-muted focus:border-lime/50 focus:ring-2 focus:ring-lime/10"
            onChange={(event) => setSearchTerm(event.currentTarget.value)}
            placeholder="Search name or muscle group"
            type="search"
            value={searchTerm}
          />
        </label>
      </div>
      {filteredExercises.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredExercises.map((exercise) => (
            <Card
              as="article"
              className="flex h-full flex-col justify-between"
              key={exercise.id}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-cyan/15 bg-cyan/10 text-cyan">
                    <Dumbbell aria-hidden="true" size={18} />
                  </span>
                  <Badge tone="neutral">{exercise.category}</Badge>
                </div>
                <h3 className="mt-4 font-semibold text-copy">
                  {exercise.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
                  {exercise.description}
                </p>
                <p className="mt-3 text-xs text-muted">
                  {exercise.targetMuscles.join(' · ')}
                </p>
              </div>
              <Button
                className="mt-5 w-full"
                onClick={() => onViewExercise(exercise.id)}
                variant="secondary"
              >
                Exercise details
                <ChevronRight
                  aria-hidden="true"
                  className="ml-1"
                  size={15}
                />
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card as="div">
          <p className="text-sm text-muted">
            No exercises match {searchTerm}. Try a name or target muscle.
          </p>
        </Card>
      )}
    </section>
  )
}

function WeeklySchedule() {
  return (
    <Card as="section">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-muted">
            EXAMPLE WEEK
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Weekly training schedule
          </h2>
        </div>
        <CalendarDays aria-hidden="true" className="text-cyan" size={19} />
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {weeklyTrainingSchedule.map((day) => (
          <div
            className="rounded-xl border border-line bg-ink-950/30 p-3"
            key={day.day}
          >
            <p className="text-xs font-semibold text-muted">{day.day}</p>
            <p className="mt-1 text-sm font-medium text-copy">{day.focus}</p>
            <p className="mt-2 text-xs text-muted">{day.duration}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[11px] leading-5 text-muted">
        Illustrative schedule only. Adjust training and recovery to your needs.
      </p>
    </Card>
  )
}

function RecentWorkoutCompletions({
  completions,
}: {
  completions: WorkoutCompletion[]
}) {
  return (
    <Card as="section">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] text-muted">
            THIS APP SESSION
          </p>
          <h2 className="mt-1 text-xl font-semibold text-copy">
            Workout completions
          </h2>
        </div>
        <CheckCircle2 aria-hidden="true" className="text-lime" size={19} />
      </div>
      {completions.length > 0 ? (
        <ul className="mt-4 divide-y divide-line">
          {completions.slice(0, 4).map((completion) => (
            <li
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1"
              key={completion.id}
            >
              <div>
                <p className="text-sm font-medium text-copy">
                  {completion.planName}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {formatCompletionDate(completion.completedAt)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-lime">
                  {completion.completedSets} sets
                </p>
                <p className="mt-1 text-xs text-muted">
                  {formatDuration(completion.durationSeconds)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-6 text-muted">
          Your completed sessions will appear here after you finish a workout.
        </p>
      )}
      <p className="mt-3 border-t border-line pt-3 text-[11px] leading-5 text-muted">
        Completion history is held in application state and clears when the app
        reloads.
      </p>
    </Card>
  )
}

function WorkoutOverview({
  completions,
  onStartWorkout,
  onViewExercise,
  searchTerm,
  setSearchTerm,
}: {
  completions: WorkoutCompletion[]
  onStartWorkout: () => void
  onViewExercise: (exerciseId: string) => void
  searchTerm: string
  setSearchTerm: (value: string) => void
}) {
  return (
    <div className="space-y-8 sm:space-y-10">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <Badge className="mb-4" tone="cyan">
            WORKOUT PLANNER
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
            Train with a clear plan.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            Browse a sample training week, review exercise guidance, and track
            each set as you go.
          </p>
        </div>
        <Badge tone="neutral">SAMPLE RECOMMENDATIONS</Badge>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <Card
          as="section"
          className="flex flex-col justify-between border-lime/20 bg-gradient-to-br from-lime/[0.07] to-surface"
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <span className="grid size-11 place-items-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                <Dumbbell aria-hidden="true" size={20} />
              </span>
              <Badge tone="lime">TODAY · SAMPLE SESSION</Badge>
            </div>
            <p className="mt-6 text-xs font-semibold tracking-[0.15em] text-muted">
              TODAY&apos;S WORKOUT
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-copy">
              {sampleWorkoutPlan.name}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
              {sampleWorkoutPlan.description} {plannedExercises.length} exercises
              with structured sets and rest intervals.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge>
                <Clock3 aria-hidden="true" className="mr-1.5" size={13} />
                {sampleWorkoutPlan.durationMinutes} min
              </Badge>
              <Badge tone="cyan">{sampleWorkoutPlan.difficulty}</Badge>
              <Badge tone="neutral">{sampleWorkoutPlan.focus}</Badge>
            </div>
          </div>
          <Button className="mt-6 w-full sm:w-auto" onClick={onStartWorkout}>
            <Play aria-hidden="true" className="mr-2" size={16} />
            Start workout
          </Button>
        </Card>

        <Card as="section" className="flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.15em] text-muted">
                  PLAN PREVIEW
                </p>
                <h2 className="mt-1 text-xl font-semibold text-copy">
                  Personalized workout plan
                </h2>
              </div>
              <Target aria-hidden="true" className="text-cyan" size={20} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="cyan">General fitness</Badge>
              <Badge tone="neutral">Sample plan</Badge>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted">
              A balanced strength-focused example for a general fitness goal.
              It is not generated from your profile, assessment, or an AI
              service.
            </p>
          </div>
          <div className="mt-5 rounded-xl border border-line bg-ink-950/30 p-3">
            <p className="text-xs font-semibold text-copy">Training focus</p>
            <p className="mt-1 text-sm text-muted">
              {sampleWorkoutPlan.focus} · {sampleWorkoutPlan.goal}
            </p>
          </div>
        </Card>
      </section>

      <WeeklySchedule />

      <ExerciseLibrary
        onViewExercise={onViewExercise}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <RecentWorkoutCompletions completions={completions} />
    </div>
  )
}

function ExerciseDetails({
  exercise,
  onBack,
  onStartWorkout,
}: {
  exercise: WorkoutExercise
  onBack: () => void
  onStartWorkout: () => void
}) {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Button className="-ml-3" onClick={onBack} variant="ghost">
        <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
        Back to exercise library
      </Button>
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <Badge className="mb-3" tone="cyan">
            {exercise.category.toUpperCase()}
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
            {exercise.name}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            {exercise.description}
          </p>
        </div>
        <Button onClick={onStartWorkout}>
          Start today&apos;s workout
          <ArrowRight aria-hidden="true" className="ml-2" size={16} />
        </Button>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card as="div">
          <p className="text-xs text-muted">TARGET MUSCLES</p>
          <p className="mt-2 text-sm font-semibold text-copy">
            {exercise.targetMuscles.join(' · ')}
          </p>
        </Card>
        <Card as="div">
          <p className="text-xs text-muted">SETS & REPS</p>
          <p className="mt-2 text-sm font-semibold text-copy">
            {exercise.sets} sets of {exercise.repetitionLabel}
          </p>
        </Card>
        <Card as="div">
          <p className="text-xs text-muted">REST</p>
          <p className="mt-2 text-sm font-semibold text-copy">
            {exercise.restSeconds} seconds between sets
          </p>
        </Card>
        <Card as="div">
          <p className="text-xs text-muted">EQUIPMENT</p>
          <p className="mt-2 text-sm font-semibold text-copy">
            {exercise.equipment}
          </p>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card as="section">
          <h2 className="font-semibold text-copy">Instructions</h2>
          <ol className="mt-4 space-y-3">
            {exercise.instructions.map((instruction, index) => (
              <li
                className="flex gap-3 text-sm leading-6 text-muted"
                key={instruction}
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-lime/20 bg-lime/10 text-xs font-semibold text-lime">
                  {index + 1}
                </span>
                {instruction}
              </li>
            ))}
          </ol>
        </Card>
        <Card as="section" className="border-amber-400/15">
          <h2 className="font-semibold text-copy">Common mistakes</h2>
          <ul className="mt-4 space-y-3">
            {exercise.commonMistakes.map((mistake) => (
              <li
                className="flex gap-3 text-sm leading-6 text-muted"
                key={mistake}
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300"
                />
                {mistake}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <p className="text-xs leading-5 text-muted">
        Use a comfortable range and stop if you feel pain, dizziness, or unusual
        shortness of breath. This sample guidance is not medical advice.
      </p>
    </div>
  )
}

function WorkoutSessionView({
  exercise,
  exerciseIndex,
  onCompleteSet,
  onExit,
  onRepInputChange,
  onSkipRest,
  onTogglePause,
  repInput,
  repInputError,
  session,
  totalSets,
}: {
  exercise: WorkoutExercise
  exerciseIndex: number
  onCompleteSet: () => void
  onExit: () => void
  onRepInputChange: (value: string) => void
  onSkipRest: () => void
  onTogglePause: () => void
  repInput: string
  repInputError: string
  session: WorkoutSessionState
  totalSets: number
}) {
  const completedSets = countCompletedSets(session.completedValues)
  const completedForExercise = session.completedValues[exercise.id] ?? []
  const nextExercise = session.pendingPosition
    ? plannedExercises[session.pendingPosition.exerciseIndex]
    : null
  const isFinalSet =
    exerciseIndex === plannedExercises.length - 1 &&
    session.setNumber === exercise.sets
  const progress = Math.round((completedSets / totalSets) * 100)

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button onClick={onExit} variant="ghost">
          <ArrowLeft aria-hidden="true" className="mr-2" size={16} />
          Exit workout
        </Button>
        <div className="flex items-center gap-2">
          <Badge tone="cyan">
            {exerciseIndex + 1} of {plannedExercises.length}
          </Badge>
          <Button onClick={onTogglePause} variant="secondary">
            {session.paused ? (
              <Play aria-hidden="true" className="mr-2" size={15} />
            ) : (
              <Pause aria-hidden="true" className="mr-2" size={15} />
            )}
            {session.paused ? 'Resume' : 'Pause'}
          </Button>
        </div>
      </div>

      <Card as="section" className="border-lime/20">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-lime">
              WORKOUT IN PROGRESS
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-copy sm:text-3xl">
              {sampleWorkoutPlan.name}
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-line bg-ink-950/40 px-3 py-2">
            <Timer aria-hidden="true" className="text-cyan" size={17} />
            <span className="font-mono text-sm tabular-nums text-copy">
              {formatDuration(session.elapsedSeconds)}
            </span>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs text-muted">
            <span>Session progress</span>
            <span>
              {completedSets} / {totalSets} sets
            </span>
          </div>
          <div
            aria-label={`Workout progress ${progress}%`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={progress}
            className="h-2 overflow-hidden rounded-full bg-ink-950/70"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-lime transition-[width]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </Card>

      {session.restRemaining > 0 ? (
        <Card as="section" className="border-cyan/20 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
            <Timer aria-hidden="true" size={22} />
          </span>
          <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-muted">
            REST TIMER
          </p>
          <p className="mt-1 font-mono text-5xl font-semibold tabular-nums text-copy">
            {formatDuration(session.restRemaining)}
          </p>
          <p className="mt-3 text-sm text-muted">
            {session.paused
              ? 'Paused · resume when you are ready.'
              : nextExercise
                ? `Next: ${nextExercise.name} · Set ${session.pendingPosition?.setNumber}`
                : 'Recover at a comfortable pace.'}
          </p>
          <Button
            className="mt-5"
            disabled={session.paused}
            onClick={onSkipRest}
            variant="secondary"
          >
            Skip rest
          </Button>
        </Card>
      ) : (
        <Card as="section">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                SET {session.setNumber} OF {exercise.sets}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-copy">
                {exercise.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Target: {exercise.repetitionLabel}
              </p>
            </div>
            <Badge tone="neutral">{exercise.targetMuscles[0]}</Badge>
          </div>

          {completedForExercise.length > 0 ? (
            <p className="mt-4 rounded-lg border border-line bg-ink-950/30 p-3 text-xs text-muted">
              Previous sets: {completedForExercise.join(' · ')}{' '}
              {exercise.trackingUnit}
            </p>
          ) : null}

          <form
            className="mt-5 flex flex-wrap items-end gap-3"
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              onCompleteSet()
            }}
          >
            <label className="min-w-40 flex-1">
              <span className="mb-2 block text-sm font-medium text-copy">
                {exercise.inputLabel}
              </span>
              <input
                className="min-h-11 w-full rounded-xl border border-line bg-ink-950/40 px-3 py-2 text-sm text-copy outline-none focus:border-lime/50 focus:ring-2 focus:ring-lime/10"
                disabled={session.paused}
                max={3600}
                min={1}
                onChange={(event) =>
                  onRepInputChange(event.currentTarget.value)
                }
                type="number"
                value={repInput}
              />
            </label>
            <Button
              disabled={session.paused}
              type="submit"
            >
              {isFinalSet ? 'Complete workout' : 'Log set'}
              <CheckCircle2
                aria-hidden="true"
                className="ml-2"
                size={16}
              />
            </Button>
          </form>
          {repInputError ? (
            <p className="mt-2 text-sm text-red-300" role="alert">
              {repInputError}
            </p>
          ) : null}
          {session.paused ? (
            <p className="mt-4 text-sm text-cyan" role="status">
              Workout paused. Resume to continue your timer and set tracking.
            </p>
          ) : null}
        </Card>
      )}

      <Card as="section">
        <div className="flex items-center gap-2">
          <Target aria-hidden="true" className="text-cyan" size={18} />
          <h2 className="font-semibold text-copy">Session guidance</h2>
        </div>
        <ul className="mt-3 space-y-2">
          {exercise.instructions.map((instruction) => (
            <li
              className="flex gap-2 text-sm leading-6 text-muted"
              key={instruction}
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan"
              />
              {instruction}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function WorkoutCompletionSummary({
  completion,
  onBackToPlan,
  onStartAgain,
}: {
  completion: WorkoutCompletion
  onBackToPlan: () => void
  onStartAgain: () => void
}) {
  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <Badge tone="lime">
        <CheckCircle2 aria-hidden="true" className="mr-1.5" size={14} />
        WORKOUT COMPLETE
      </Badge>
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
          Strong work. Session complete.
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {completion.planName} · completed {formatCompletionDate(completion.completedAt)}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card as="div">
          <p className="text-xs text-muted">SETS TRACKED</p>
          <p className="mt-2 text-2xl font-semibold text-lime">
            {completion.completedSets}
          </p>
        </Card>
        <Card as="div">
          <p className="text-xs text-muted">SESSION TIME</p>
          <p className="mt-2 text-2xl font-semibold text-copy">
            {formatDuration(completion.durationSeconds)}
          </p>
        </Card>
        <Card as="div">
          <p className="text-xs text-muted">EXERCISES</p>
          <p className="mt-2 text-2xl font-semibold text-copy">
            {completion.exercises.length}
          </p>
        </Card>
      </div>

      <Card as="section">
        <h2 className="font-semibold text-copy">Set-by-set summary</h2>
        <ul className="mt-3 divide-y divide-line">
          {completion.exercises.map((exercise) => (
            <li
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1"
              key={exercise.exerciseId}
            >
              <span className="text-sm font-medium text-copy">
                {exercise.name}
              </span>
              <span className="text-right text-xs text-muted">
                {exercise.completedValues.length} sets ·{' '}
                {exercise.completedValues.join(' / ')}{' '}
                {exercise.trackingValueLabel}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-muted">
          This completion is saved in application state for this session only.
          Sample workout guidance is not an AI-generated training prescription.
        </p>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button onClick={onBackToPlan}>
          Back to workout plan
          <ArrowRight aria-hidden="true" className="ml-2" size={16} />
        </Button>
        <Button onClick={onStartAgain} variant="secondary">
          <RotateCcw aria-hidden="true" className="mr-2" size={15} />
          Start again
        </Button>
      </div>
    </section>
  )
}

export function WorkoutPlanPage() {
  const { completedWorkouts, recordWorkoutCompletion } = useWorkoutHistory()
  const [view, setView] = useState<WorkoutView>('overview')
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    null,
  )
  const [searchTerm, setSearchTerm] = useState('')
  const [session, setSession] = useState<WorkoutSessionState | null>(null)
  const [lastCompletion, setLastCompletion] =
    useState<WorkoutCompletion | null>(null)

  const selectedExercise = selectedExerciseId
    ? getExercise(selectedExerciseId)
    : null
  const activeExercise = session
    ? plannedExercises[session.exerciseIndex]
    : null
  const totalSets = plannedExercises.reduce(
    (total, exercise) => total + exercise.sets,
    0,
  )

  useEffect(() => {
    if (view !== 'session' || session?.paused !== false) {
      return
    }
    const intervalId = window.setInterval(() => {
      setSession((current) => {
        if (!current || current.paused) {
          return current
        }
        const elapsedSeconds = current.elapsedSeconds + 1
        if (current.restRemaining > 0) {
          const restRemaining = current.restRemaining - 1
          if (restRemaining === 0 && current.pendingPosition) {
            const nextExercise =
              plannedExercises[current.pendingPosition.exerciseIndex]
            if (!nextExercise) {
              throw new Error('Workout session moved past its final exercise.')
            }
            return {
              ...current,
              ...current.pendingPosition,
              elapsedSeconds,
              repInput: String(nextExercise.targetReps),
              repInputError: '',
              pendingPosition: null,
              restRemaining: 0,
            }
          }
          return { ...current, elapsedSeconds, restRemaining }
        }
        return { ...current, elapsedSeconds }
      })
    }, 1000)
    return () => window.clearInterval(intervalId)
  }, [session?.paused, view])

  function startWorkout() {
    const firstExercise = plannedExercises[0]
    if (!firstExercise) {
      throw new Error('The sample workout does not contain any exercises.')
    }
    setLastCompletion(null)
    setSession({
      exerciseIndex: 0,
      setNumber: 1,
      elapsedSeconds: 0,
      paused: false,
      repInput: String(firstExercise.targetReps),
      repInputError: '',
      completedValues: {},
      restRemaining: 0,
      pendingPosition: null,
    })
    setView('session')
  }

  function exitWorkout() {
    setSession(null)
    setView('overview')
  }

  function skipRest() {
    setSession((current) => {
      if (!current || !current.pendingPosition || current.paused) {
        return current
      }
      const nextExercise =
        plannedExercises[current.pendingPosition.exerciseIndex]
      if (!nextExercise) {
        throw new Error('Workout session moved past its final exercise.')
      }
      return {
        ...current,
        ...current.pendingPosition,
        repInput: String(nextExercise.targetReps),
        repInputError: '',
        pendingPosition: null,
        restRemaining: 0,
      }
    })
  }

  function togglePause() {
    setSession((current) =>
      current ? { ...current, paused: !current.paused } : current,
    )
  }

  function completeSet() {
    if (!session || !activeExercise) {
      return
    }
    const completedValue = Number(session.repInput)
    if (
      !Number.isInteger(completedValue) ||
      completedValue < 1 ||
      completedValue > 3600
    ) {
      setSession((current) =>
        current
          ? {
              ...current,
              repInputError: 'Enter a whole number between 1 and 3600.',
            }
          : current,
      )
      return
    }

    const completedValues = {
      ...session.completedValues,
      [activeExercise.id]: [
        ...(session.completedValues[activeExercise.id] ?? []),
        completedValue,
      ],
    }
    const updatedSession = {
      ...session,
      completedValues,
      repInputError: '',
    }
    const isLastSet = session.setNumber >= activeExercise.sets
    const isLastExercise =
      session.exerciseIndex === plannedExercises.length - 1

    if (isLastSet && isLastExercise) {
      const exercises = getCompletedExercises(completedValues)
      const completedSets = countCompletedSets(completedValues)
      const completion = recordWorkoutCompletion({
        planId: sampleWorkoutPlan.id,
        planName: sampleWorkoutPlan.name,
        durationSeconds: session.elapsedSeconds,
        completedSets,
        exercises,
      })
      setLastCompletion(completion)
      setSession(null)
      setView('summary')
      return
    }

    const pendingPosition: SessionPosition = isLastSet
      ? { exerciseIndex: session.exerciseIndex + 1, setNumber: 1 }
      : { exerciseIndex: session.exerciseIndex, setNumber: session.setNumber + 1 }

    setSession({
      ...updatedSession,
      restRemaining: activeExercise.restSeconds,
      pendingPosition,
    })
  }

  function updateRepInput(value: string) {
    setSession((current) =>
      current ? { ...current, repInput: value, repInputError: '' } : current,
    )
  }

  function viewExercise(exerciseId: string) {
    setSelectedExerciseId(exerciseId)
    setView('exercise')
  }

  function returnToOverview() {
    setSelectedExerciseId(null)
    setView('overview')
  }

  return (
    <DashboardShell>
      {view === 'overview' ? (
        <WorkoutOverview
          completions={completedWorkouts}
          onStartWorkout={startWorkout}
          onViewExercise={viewExercise}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      ) : null}

      {view === 'exercise' && selectedExercise ? (
        <ExerciseDetails
          exercise={selectedExercise}
          onBack={returnToOverview}
          onStartWorkout={startWorkout}
        />
      ) : null}

      {view === 'session' && session && activeExercise ? (
        <WorkoutSessionView
          exercise={activeExercise}
          exerciseIndex={session.exerciseIndex}
          onCompleteSet={completeSet}
          onExit={exitWorkout}
          onRepInputChange={updateRepInput}
          onSkipRest={skipRest}
          onTogglePause={togglePause}
          repInput={session.repInput}
          repInputError={session.repInputError}
          session={session}
          totalSets={totalSets}
        />
      ) : null}

      {view === 'summary' && lastCompletion ? (
        <WorkoutCompletionSummary
          completion={lastCompletion}
          onBackToPlan={returnToOverview}
          onStartAgain={startWorkout}
        />
      ) : null}
    </DashboardShell>
  )
}
