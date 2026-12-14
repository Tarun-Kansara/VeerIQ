import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Dumbbell,
  Footprints,
  Goal,
  Ruler,
  Settings,
  Trophy,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AssessmentHistory } from '../assessment/components/AssessmentHistory'
import { sampleAssessmentHistory } from '../assessment/data'
import {
  demoAssessmentSummary,
  demoTestResults,
} from '../assessment/resultsData'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ProfileAvatar } from '../../components/ui/ProfileAvatar'
import { sampleWorkoutPlan } from '../workout/data'
import type { WorkoutCompletion } from '../workout/WorkoutContext'
import { useWorkoutHistory } from '../workout/useWorkoutHistory'
import type { SavedUserProfile } from './types'
import { useUserProfile } from './useUserProfile'

const demoProfile: SavedUserProfile = {
  fullName: 'Demo Athlete',
  age: 24,
  gender: null,
  profileImage: null,
  fitnessCategory: 'Athlete',
  heightCm: 175,
  weightKg: 72,
  fitnessExperience: '3+ years',
  activityLevel: 'Very active',
  fitnessGoals: ['Build strength', 'Improve endurance', 'Athletic performance'],
  workoutLocation: 'Gym',
  workoutDurationMinutes: 45,
  dietaryPreferences: [],
  workoutsPerWeek: 5,
}

const demoWorkoutHistory: WorkoutCompletion[] = [
  {
    id: 'demo-workout-dec-12',
    planId: sampleWorkoutPlan.id,
    planName: sampleWorkoutPlan.name,
    completedAt: '2026-12-12T16:30:00.000Z',
    durationSeconds: 42 * 60,
    completedSets: 15,
    exercises: [],
  },
  {
    id: 'demo-workout-dec-10',
    planId: sampleWorkoutPlan.id,
    planName: 'Lower-body Strength',
    completedAt: '2026-12-10T17:15:00.000Z',
    durationSeconds: 36 * 60,
    completedSets: 12,
    exercises: [],
  },
  {
    id: 'demo-workout-dec-08',
    planId: sampleWorkoutPlan.id,
    planName: 'Upper-body Strength',
    completedAt: '2026-12-08T16:45:00.000Z',
    durationSeconds: 39 * 60,
    completedSets: 14,
    exercises: [],
  },
]

const demoCompletedWorkoutCount = 102

const demoAchievements = [
  { title: 'Consistency builder', detail: '5-week training streak', icon: Award },
  { title: 'Jump milestone', detail: '42 cm vertical jump', icon: Zap },
  { title: 'Strength habit', detail: '24 push-ups recorded', icon: Dumbbell },
] as const

function formatDate(dateString: string) {
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable'
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function formatDuration(seconds: number) {
  const minutes = Math.round(seconds / 60)
  return `${minutes} min`
}

function downloadReport(
  profile: SavedUserProfile,
  workouts: WorkoutCompletion[],
  hasSavedProfile: boolean,
  completedWorkoutCount: number,
  isSampleWorkoutHistory: boolean,
) {
  const scoredResults = demoTestResults
    .filter((result) => result.score !== null)
    .map(
      (result) =>
        `- ${result.name}: ${result.result} (demo index ${result.score}/100)`,
    )
  const workoutLines = workouts.map(
    (workout) =>
      `- ${workout.planName}: ${formatDate(workout.completedAt)}, ${formatDuration(
        workout.durationSeconds,
      )}, ${workout.completedSets} sets`,
  )
  const report = [
    'VEERIQ ATHLETE PERFORMANCE PROFILE',
    hasSavedProfile
      ? 'Profile details: saved in this app session'
      : 'Profile details: illustrative demo profile',
    'Performance metrics and history: illustrative demo data',
    '',
    `Name: ${profile.fullName}`,
    `Fitness category: ${profile.fitnessCategory}`,
    `Fitness level: ${demoAssessmentSummary.fitnessLevel}`,
    `Age: ${profile.age}`,
    `Height: ${profile.heightCm} cm`,
    `Weight: ${profile.weightKg} kg`,
    `Training experience: ${profile.fitnessExperience}`,
    `Fitness goals: ${profile.fitnessGoals.join(', ') || 'None selected'}`,
    '',
    `Overall fitness score: ${demoAssessmentSummary.score}/100`,
    `Last sample assessment: ${demoAssessmentSummary.lastAssessmentDate}`,
    `Total assessments shown: ${sampleAssessmentHistory.length}`,
    `Completed workouts (${isSampleWorkoutHistory ? 'six-month demo total' : 'this app session'}): ${completedWorkoutCount}`,
    `Recent workout history entries shown: ${workouts.length}`,
    '',
    'BEST PERFORMANCE RECORDS — SAMPLE DATA',
    ...scoredResults,
    '',
    'ASSESSMENT HISTORY — SAMPLE DATA',
    ...sampleAssessmentHistory.map(
      (item) => `- ${item.name}: ${item.date} · ${item.result}`,
    ),
    '',
    'WORKOUT HISTORY',
    ...workoutLines,
    '',
    'This report is for demonstration only. Results are not personalized,',
    'and no AI-generated assessment or recommendation is included.',
  ].join('\n')
  const file = new Blob([report], { type: 'text/plain;charset=utf-8' })
  const downloadUrl = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = 'veeriq-athlete-performance-report.txt'
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)
}

function ProfileStat({
  icon: Icon,
  label,
  note,
  value,
}: {
  icon: typeof Activity
  label: string
  note: string
  value: string
}) {
  return (
    <Card as="article" className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted">{label}</p>
        <Icon aria-hidden="true" className="text-cyan" size={17} />
      </div>
      <p className="mt-3 text-2xl font-semibold text-copy">{value}</p>
      <p className="mt-1 text-[11px] text-muted">{note}</p>
    </Card>
  )
}

function ProfileDetails({ profile }: { profile: SavedUserProfile }) {
  const details = [
    { label: 'Age', value: `${profile.age} years` },
    { label: 'Height', value: `${profile.heightCm} cm` },
    { label: 'Weight', value: `${profile.weightKg} kg` },
    { label: 'Training experience', value: profile.fitnessExperience },
    { label: 'Activity level', value: profile.activityLevel },
    { label: 'Training location', value: profile.workoutLocation },
  ]

  return (
    <Card as="section" aria-label="Athlete details">
      <div className="flex items-center gap-2">
        <Ruler aria-hidden="true" className="text-cyan" size={18} />
        <h2 className="text-lg font-semibold text-copy">Athlete details</h2>
      </div>
      <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {details.map((detail) => (
          <div className="border-b border-line/70 pb-3" key={detail.label}>
            <dt className="text-xs text-muted">{detail.label}</dt>
            <dd className="mt-1 text-sm font-medium text-copy">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-5">
        <p className="flex items-center gap-2 text-sm font-medium text-copy">
          <Goal aria-hidden="true" className="text-lime" size={17} />
          Fitness goals
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {profile.fitnessGoals.length > 0 ? (
            profile.fitnessGoals.map((goal) => (
              <Badge key={goal} tone="neutral">
                {goal}
              </Badge>
            ))
          ) : (
            <span className="text-sm text-muted">No goals selected</span>
          )}
        </div>
      </div>
      <p className="mt-5 text-xs text-muted">
        Preferred session: {profile.workoutDurationMinutes} minutes ·{' '}
        {profile.workoutsPerWeek} days per week
      </p>
    </Card>
  )
}

function BestPerformanceRecords() {
  const records = demoTestResults.filter((result) => result.score !== null)
  const icons = [Zap, Footprints, Dumbbell, Activity, Clock3] as const

  return (
    <Card as="section" aria-label="Best performance records">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            PERSONAL BESTS
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Best performance records
          </h2>
        </div>
        <Trophy aria-hidden="true" className="text-lime" size={20} />
      </div>
      <ul className="mt-4 divide-y divide-line">
        {records.map((record, index) => {
          const Icon = icons[index]

          return (
            <li
              className="flex items-center justify-between gap-3 py-3 first:pt-1"
              key={record.testId}
            >
              <div className="flex min-w-0 items-center gap-3">
                <Icon
                  aria-hidden="true"
                  className="shrink-0 text-cyan"
                  size={17}
                />
                <span className="truncate text-sm text-copy">{record.name}</span>
              </div>
              <span className="shrink-0 text-sm font-semibold text-lime">
                {record.result}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-[11px] text-muted">
        Illustrative sample records · Not measured or verified
      </p>
    </Card>
  )
}

function WorkoutHistory({
  workouts,
  isSample,
}: {
  workouts: WorkoutCompletion[]
  isSample: boolean
}) {
  return (
    <Card as="section" aria-label="Workout history" id="workout-history">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            TRAINING LOG
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Workout history
          </h2>
        </div>
        <Link
          className="inline-flex items-center gap-1 text-xs font-semibold text-cyan transition hover:text-copy"
          to="/workout-plan"
        >
          View planner <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
      <ul className="mt-4 divide-y divide-line">
        {workouts.slice(0, 4).map((workout) => (
          <li
            className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1"
            key={workout.id}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-copy">
                {workout.planName}
              </p>
              <p className="mt-1 text-xs text-muted">
                {formatDate(workout.completedAt)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-lime">
                {workout.completedSets} sets
              </p>
              <p className="mt-1 text-xs text-muted">
                {formatDuration(workout.durationSeconds)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {isSample ? (
        <p className="mt-3 text-[11px] leading-5 text-muted">
          Recent sample sessions · The profile shows a six-month demo total of{' '}
          {demoCompletedWorkoutCount} workouts. Completing a workout records
          session activity in app memory.
        </p>
      ) : (
        <p className="mt-3 text-[11px] leading-5 text-muted">
          Session activity is held in app memory and clears when the app reloads.
        </p>
      )}
    </Card>
  )
}

function AchievementBadges() {
  return (
    <Card as="section" aria-label="Achievement badges">
      <div className="flex items-center gap-2">
        <Award aria-hidden="true" className="text-lime" size={18} />
        <h2 className="text-lg font-semibold text-copy">Achievement badges</h2>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {demoAchievements.map((achievement) => {
          const Icon = achievement.icon

          return (
            <div
              className="flex items-start gap-3 rounded-xl border border-line bg-ink-950/40 p-3"
              key={achievement.title}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-lime/20 bg-lime/10 text-lime">
                <Icon aria-hidden="true" size={17} />
              </span>
              <div>
                <p className="text-sm font-semibold text-copy">
                  {achievement.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  {achievement.detail}
                </p>
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-[11px] text-muted">
        Illustrative badges · Not earned through tracked activity
      </p>
    </Card>
  )
}

export function ProfilePage() {
  const { profile } = useUserProfile()
  const { completedWorkouts } = useWorkoutHistory()
  const navigate = useNavigate()
  const [downloadMessage, setDownloadMessage] = useState('')
  const hasSavedProfile = profile !== null
  const athlete = profile ?? demoProfile
  const isSampleWorkoutHistory = completedWorkouts.length === 0
  const workouts = isSampleWorkoutHistory
    ? demoWorkoutHistory
    : completedWorkouts
  const completedWorkoutCount = isSampleWorkoutHistory
    ? demoCompletedWorkoutCount
    : completedWorkouts.length

  function handleDownloadReport() {
    downloadReport(
      athlete,
      workouts,
      hasSavedProfile,
      completedWorkoutCount,
      isSampleWorkoutHistory,
    )
    setDownloadMessage('Your performance report has been downloaded.')
  }

  return (
    <DashboardShell>
      <div className="space-y-6 sm:space-y-8">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.16em] text-cyan">
              VEERIQ ATHLETE PROFILE
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-copy sm:text-4xl">
              Performance profile
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Your athlete details, performance highlights, and training
              history in one place.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => navigate('/settings')} variant="ghost">
              <Settings aria-hidden="true" className="mr-2" size={16} />
              Settings
            </Button>
            <Button
              onClick={() => navigate('/profile/setup')}
              variant="secondary"
            >
              Edit profile
            </Button>
            <Button onClick={handleDownloadReport}>
              <ArrowDownToLine aria-hidden="true" className="mr-2" size={16} />
              Download performance report
            </Button>
          </div>
        </section>

        <div
          aria-live="polite"
          className="sr-only"
          role="status"
        >
          {downloadMessage}
        </div>

        <section
          aria-label="Athlete profile summary"
          className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full bg-lime/5 blur-[90px]"
          />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex min-w-0 flex-wrap items-center gap-4 sm:gap-6">
              <ProfileAvatar
                image={athlete.profileImage}
                name={athlete.fullName}
                size="large"
              />
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge tone={hasSavedProfile ? 'lime' : 'neutral'}>
                    {hasSavedProfile ? 'PROFILE SAVED' : 'DEMO PROFILE'}
                  </Badge>
                  <Badge tone="cyan">
                    <span className="mr-1 text-[10px] text-muted">
                      CATEGORY
                    </span>
                    {athlete.fitnessCategory}
                  </Badge>
                </div>
                <h2 className="break-words text-2xl font-semibold tracking-tight text-copy sm:text-3xl">
                  {athlete.fullName}
                </h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-lime"
                    size={16}
                  />
                  <span>
                    <span className="text-xs">FITNESS LEVEL · </span>
                    <span className="font-medium text-copy">
                      {demoAssessmentSummary.fitnessLevel}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-ink-950/50 p-5 sm:min-w-64">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                OVERALL FITNESS SCORE
              </p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-5xl font-semibold leading-none text-lime">
                  {demoAssessmentSummary.score}
                </span>
                <span className="pb-1 text-sm text-muted">/ 100</span>
              </div>
              <p className="mt-3 text-xs text-muted">
                Sample assessment · {demoAssessmentSummary.lastAssessmentDate}
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label="Performance summary"
          className="grid gap-3 sm:grid-cols-3"
        >
          <ProfileStat
            icon={CalendarDays}
            label="Total assessments"
            note={`${sampleAssessmentHistory.length} sample history entries`}
            value={String(sampleAssessmentHistory.length)}
          />
          <ProfileStat
            icon={Dumbbell}
            label="Completed workouts"
            note={
              isSampleWorkoutHistory
                ? 'Six-month demo total'
                : 'Completed in this app session'
            }
            value={String(completedWorkoutCount)}
          />
          <ProfileStat
            icon={Trophy}
            label="Performance records"
            note="Sample personal bests"
            value={String(demoTestResults.filter((result) => result.score !== null).length)}
          />
        </section>

        <section
          aria-label="Profile details and best performance"
          className="grid gap-4 lg:grid-cols-2"
        >
          <ProfileDetails profile={athlete} />
          <BestPerformanceRecords />
        </section>

        <AchievementBadges />

        <section
          aria-label="Athlete history"
          className="grid gap-4 lg:grid-cols-2"
        >
          <div id="assessment-history">
            <AssessmentHistory history={sampleAssessmentHistory} />
            <div className="mt-3">
              <Link
                className="inline-flex items-center gap-1 text-sm font-medium text-cyan transition hover:text-copy"
                to="/assessment"
              >
                Open assessments <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
          <WorkoutHistory
            isSample={isSampleWorkoutHistory}
            workouts={workouts}
          />
        </section>

        <p className="text-center text-xs leading-5 text-muted">
          Profile details are stored in application memory only. Assessment
          scores, personal bests, and achievement badges are illustrative demo
          data, not personalized or AI-generated.
        </p>
      </div>
    </DashboardShell>
  )
}
