import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BrandLogo } from '../../components/layout/BrandLogo'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { useUserProfile } from './useUserProfile'
import { ProfileStepFields } from './components/ProfileStepFields'
import { validateProfileStep } from './validation'
import type {
  ProfileErrors,
  ProfileFormValues,
  SavedUserProfile,
} from './types'
import { PROFILE_STEP_TITLES } from './types'

const initialFormValues: ProfileFormValues = {
  fullName: '',
  age: '',
  gender: '',
  profileImage: null,
  fitnessCategory: '',
  heightCm: '',
  weightKg: '',
  fitnessExperience: '',
  activityLevel: '',
  fitnessGoals: [],
  workoutLocation: '',
  workoutDurationMinutes: '',
  dietaryPreferences: [],
  workoutsPerWeek: '',
}

function getFormValues(profile: SavedUserProfile | null): ProfileFormValues {
  if (!profile) {
    return initialFormValues
  }

  return {
    fullName: profile.fullName,
    age: String(profile.age),
    gender: profile.gender ?? '',
    profileImage: profile.profileImage,
    fitnessCategory: profile.fitnessCategory,
    heightCm: String(profile.heightCm),
    weightKg: String(profile.weightKg),
    fitnessExperience: profile.fitnessExperience,
    activityLevel: profile.activityLevel,
    fitnessGoals: [...profile.fitnessGoals],
    workoutLocation: profile.workoutLocation,
    workoutDurationMinutes: String(profile.workoutDurationMinutes),
    dietaryPreferences: [...profile.dietaryPreferences],
    workoutsPerWeek: String(profile.workoutsPerWeek),
  }
}

function toSavedProfile(values: ProfileFormValues): SavedUserProfile | null {
  if (!values.fitnessCategory || !values.workoutLocation) {
    return null
  }

  return {
    fullName: values.fullName.trim(),
    age: Number(values.age),
    gender: values.gender || null,
    profileImage: values.profileImage,
    fitnessCategory: values.fitnessCategory,
    heightCm: Number(values.heightCm),
    weightKg: Number(values.weightKg),
    fitnessExperience: values.fitnessExperience,
    activityLevel: values.activityLevel,
    fitnessGoals: [...values.fitnessGoals],
    workoutLocation: values.workoutLocation,
    workoutDurationMinutes: Number(values.workoutDurationMinutes),
    dietaryPreferences: [...values.dietaryPreferences],
    workoutsPerWeek: Number(values.workoutsPerWeek),
  }
}

export function ProfileSetupPage() {
  const { profile, saveProfile } = useUserProfile()
  const [values, setValues] = useState<ProfileFormValues>(() =>
    getFormValues(profile),
  )
  const [stepIndex, setStepIndex] = useState(0)
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [isSaved, setIsSaved] = useState(false)
  const [saveError, setSaveError] = useState('')
  const navigate = useNavigate()

  function updateField<Key extends keyof ProfileFormValues>(
    field: Key,
    value: ProfileFormValues[Key],
  ) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaveError('')

    const nextErrors = validateProfileStep(stepIndex, values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    if (stepIndex < PROFILE_STEP_TITLES.length - 1) {
      setStepIndex((current) => current + 1)
      return
    }

    const savedProfile = toSavedProfile(values)
    if (!savedProfile) {
      setSaveError('Please complete the required profile details.')
      return
    }

    saveProfile(savedProfile)
    setIsSaved(true)
  }

  function handleBack() {
    setErrors({})
    setStepIndex((current) => Math.max(current - 1, 0))
  }

  const progressPercent =
    ((stepIndex + 1) / PROFILE_STEP_TITLES.length) * 100

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-48 top-1/4 size-[32rem] rounded-full bg-lime/5 blur-[110px]" />
        <div className="absolute -right-52 -top-40 size-[30rem] rounded-full bg-cyan/5 blur-[110px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-line py-5 sm:py-6">
          <Link aria-label="VeerIQ home" className="no-underline" to="/home">
            <BrandLogo />
          </Link>
          <Badge tone="cyan">PROFILE SETUP</Badge>
        </header>

        <main className="mx-auto w-full max-w-3xl flex-1 py-10 sm:py-14">
          {isSaved && profile ? (
            <section aria-live="polite" className="space-y-7">
              <Badge tone="lime">
                <Check aria-hidden="true" className="mr-1.5" size={14} />
                PROFILE SAVED
              </Badge>
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-copy sm:text-5xl">
                  You&apos;re set, {profile.fullName.split(' ')[0]}.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
                  Your profile is saved in this app session and is ready to
                  personalize your VeerIQ experience.
                </p>
              </div>
              <Card as="div">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.16em] text-cyan">
                      FITNESS CATEGORY
                    </p>
                    <h2 className="mt-2 text-xl font-semibold text-copy">
                      {profile.fitnessCategory}
                    </h2>
                  </div>
                  <Badge tone="lime">{profile.workoutLocation}</Badge>
                </div>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-medium text-copy">Your goals</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {profile.fitnessGoals.map((goal) => (
                      <Badge key={goal} tone="neutral">
                        {goal}
                      </Badge>
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-xs leading-5 text-muted">
                  Your details remain in application memory. They have not been
                  uploaded to a server.
                </p>
              </Card>
              <div className="flex flex-wrap justify-between gap-3">
                <Button
                  onClick={() => {
                    setIsSaved(false)
                    setStepIndex(0)
                  }}
                  variant="secondary"
                >
                  Edit profile
                </Button>
                <Button
                  onClick={() => navigate('/home')}
                >
                  Continue to VeerIQ
                  <ArrowRight
                    aria-hidden="true"
                    className="ml-2"
                    size={16}
                  />
                </Button>
              </div>
            </section>
          ) : (
            <section>
              <div className="mb-8">
                <Badge className="mb-5" tone="lime">
                  PERSONALIZE YOUR EXPERIENCE
                </Badge>
                <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
                  Build your fitness profile
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
                  A few details help shape your training experience. You can
                  update these preferences later.
                </p>
              </div>

              <div className="mb-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-copy">
                    Step {stepIndex + 1} of {PROFILE_STEP_TITLES.length}
                    <span className="mx-2 text-line">/</span>
                    <span className="text-muted">
                      {PROFILE_STEP_TITLES[stepIndex]}
                    </span>
                  </p>
                  <span className="text-xs tabular-nums text-muted">
                    {Math.round(progressPercent)}%
                  </span>
                </div>
                <div
                  aria-label={`Step ${stepIndex + 1} of ${PROFILE_STEP_TITLES.length}`}
                  aria-valuemax={100}
                  aria-valuemin={0}
                  aria-valuenow={progressPercent}
                  className="h-1.5 overflow-hidden rounded-full bg-line"
                  role="progressbar"
                >
                  <div
                    className="h-full rounded-full bg-lime transition-[width] duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <ol className="grid grid-cols-5 gap-2" aria-label="Profile setup steps">
                  {PROFILE_STEP_TITLES.map((title, index) => (
                    <li
                      className={`truncate text-center text-[10px] font-medium sm:text-xs ${
                        index === stepIndex ? 'text-lime' : 'text-muted'
                      }`}
                      key={title}
                    >
                      {title}
                    </li>
                  ))}
                </ol>
              </div>

              <Card as="div" className="p-5 sm:p-8">
                <form noValidate onSubmit={handleSubmit}>
                  <div className="mb-7">
                    <h2 className="text-xl font-semibold text-copy">
                      {stepIndex === 0 && 'Personal information'}
                      {stepIndex === 1 && 'Choose your fitness category'}
                      {stepIndex === 2 && 'Physical information'}
                      {stepIndex === 3 && 'Choose your fitness goals'}
                      {stepIndex === 4 && 'Set your preferences'}
                    </h2>
                  </div>

                  <ProfileStepFields
                    errors={errors}
                    stepIndex={stepIndex}
                    updateField={updateField}
                    values={values}
                  />

                  {saveError ? (
                    <p className="mt-5 text-sm text-red-300" role="alert">
                      {saveError}
                    </p>
                  ) : null}

                  <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
                    <Button
                      disabled={stepIndex === 0}
                      onClick={handleBack}
                      type="button"
                      variant="secondary"
                    >
                      <ArrowLeft
                        aria-hidden="true"
                        className="mr-2"
                        size={16}
                      />
                      Back
                    </Button>
                    <Button type="submit">
                      {stepIndex === PROFILE_STEP_TITLES.length - 1
                        ? 'Save profile'
                        : 'Continue'}
                      {stepIndex < PROFILE_STEP_TITLES.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-2"
                          size={16}
                        />
                      ) : null}
                    </Button>
                  </div>
                </form>
              </Card>
            </section>
          )}
        </main>

        <footer className="border-t border-line py-4 text-center text-xs text-muted">
          Profile information is held in app memory only and is not uploaded.
        </footer>
      </div>
    </div>
  )
}
