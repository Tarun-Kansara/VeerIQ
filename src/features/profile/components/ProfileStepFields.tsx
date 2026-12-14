import { SelectField } from '../../../components/ui/SelectField'
import { TextField } from '../../../components/ui/TextField'
import { ChoiceCard } from './ChoiceCard'
import { ProfileImagePicker } from './ProfileImagePicker'
import type {
  DietaryPreference,
  FitnessCategory,
  Gender,
  ProfileErrors,
  ProfileFormValues,
} from '../types'
import {
  activityLevelOptions,
  dietaryPreferences,
  fitnessCategories,
  fitnessExperienceOptions,
  fitnessGoals,
  workoutDurationOptions,
  workoutLocations,
} from '../types'

interface ProfileStepFieldsProps {
  stepIndex: number
  values: ProfileFormValues
  errors: ProfileErrors
  updateField: <Key extends keyof ProfileFormValues>(
    field: Key,
    value: ProfileFormValues[Key],
  ) => void
}

const genders: Gender[] = [
  'Woman',
  'Man',
  'Non-binary',
  'Prefer not to say',
]
const genderOptions = genders.map((gender) => ({
  label: gender,
  value: gender,
}))

const experienceOptions = fitnessExperienceOptions.map((option) => ({
  label: option,
  value: option,
}))

const activityOptions = activityLevelOptions.map((option) => ({
  label: option,
  value: option,
}))

const frequencyOptions = Array.from({ length: 7 }, (_, index) => {
  const days = index + 1
  return {
    label: `${days} ${days === 1 ? 'day' : 'days'} per week`,
    value: String(days),
  }
})

export function ProfileStepFields({
  errors,
  stepIndex,
  updateField,
  values,
}: ProfileStepFieldsProps) {
  if (stepIndex === 0) {
    return (
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            autoComplete="name"
            error={errors.fullName}
            id="profile-full-name"
            label="Full name"
            onChange={(event) => updateField('fullName', event.target.value)}
            placeholder="Your name"
            value={values.fullName}
          />
          <TextField
            error={errors.age}
            id="profile-age"
            label="Age"
            max={120}
            min={1}
            onChange={(event) => updateField('age', event.target.value)}
            placeholder="Your age"
            type="number"
            value={values.age}
          />
        </div>
        <SelectField
          id="profile-gender"
          label="Gender"
          onChange={(event) => {
            const selectedGender = genders.find(
              (gender) => gender === event.target.value,
            )
            updateField('gender', selectedGender ?? '')
          }}
          options={genderOptions}
          placeholder="Prefer not to say (optional)"
          value={values.gender}
        />
        <ProfileImagePicker
          error={errors.profileImage}
          onChange={(file) => updateField('profileImage', file)}
          value={values.profileImage}
        />
      </div>
    )
  }

  if (stepIndex === 1) {
    const categoryDescriptions: Record<FitnessCategory, string> = {
      Athlete: 'Structured training for sport and performance.',
      'General Fitness User': 'Fitness for everyday health and activity.',
      Beginner: 'New to a regular fitness routine.',
      Intermediate: 'Building consistency and training experience.',
      Advanced: 'Experienced with regular, structured training.',
    }

    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">Choose the category that fits you best.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {fitnessCategories.map((category) => (
            <ChoiceCard
              checked={values.fitnessCategory === category}
              description={categoryDescriptions[category]}
              key={category}
              label={category}
              name="fitness-category"
              onChange={(value) => {
                const selected = fitnessCategories.find(
                  (item) => item === value,
                )
                if (selected) {
                  updateField('fitnessCategory', selected)
                }
              }}
              type="radio"
              value={category}
            />
          ))}
        </div>
        {errors.fitnessCategory ? (
          <p className="text-xs text-red-300" role="alert">
            {errors.fitnessCategory}
          </p>
        ) : null}
      </div>
    )
  }

  if (stepIndex === 2) {
    return (
      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            error={errors.heightCm}
            id="profile-height"
            label="Height (cm)"
            max={250}
            min={80}
            onChange={(event) => updateField('heightCm', event.target.value)}
            placeholder="e.g. 175"
            type="number"
            value={values.heightCm}
          />
          <TextField
            error={errors.weightKg}
            id="profile-weight"
            label="Weight (kg)"
            max={400}
            min={20}
            onChange={(event) => updateField('weightKg', event.target.value)}
            placeholder="e.g. 70"
            type="number"
            value={values.weightKg}
          />
        </div>
        <SelectField
          error={errors.fitnessExperience}
          id="profile-experience"
          label="Fitness experience"
          onChange={(event) =>
            updateField('fitnessExperience', event.target.value)
          }
          options={experienceOptions}
          placeholder="Select your experience"
          value={values.fitnessExperience}
        />
        <SelectField
          error={errors.activityLevel}
          id="profile-activity"
          label="Activity level"
          onChange={(event) => updateField('activityLevel', event.target.value)}
          options={activityOptions}
          placeholder="Select your typical activity"
          value={values.activityLevel}
        />
      </div>
    )
  }

  if (stepIndex === 3) {
    function toggleGoal(value: string, checked: boolean) {
      const goal = fitnessGoals.find((item) => item === value)
      if (!goal) {
        return
      }

      const nextGoals = checked
        ? [...values.fitnessGoals, goal]
        : values.fitnessGoals.filter((item) => item !== goal)
      updateField('fitnessGoals', nextGoals)
    }

    return (
      <div className="space-y-3">
        <p className="text-sm text-muted">Choose all that apply.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {fitnessGoals.map((goal) => (
            <ChoiceCard
              checked={values.fitnessGoals.includes(goal)}
              key={goal}
              label={goal}
              name="fitness-goals"
              onChange={toggleGoal}
              type="checkbox"
              value={goal}
            />
          ))}
        </div>
        {errors.fitnessGoals ? (
          <p className="text-xs text-red-300" role="alert">
            {errors.fitnessGoals}
          </p>
        ) : null}
      </div>
    )
  }

  if (stepIndex === 4) {
    function togglePreference(value: string, checked: boolean) {
      const preference = dietaryPreferences.find((item) => item === value)
      if (!preference) {
        return
      }

      let nextPreferences: DietaryPreference[]
      if (!checked) {
        nextPreferences = values.dietaryPreferences.filter(
          (item) => item !== preference,
        )
      } else if (preference === 'No specific preference') {
        nextPreferences = [preference]
      } else {
        nextPreferences = [
          ...values.dietaryPreferences.filter(
            (item) => item !== 'No specific preference',
          ),
          preference,
        ]
      }
      updateField('dietaryPreferences', nextPreferences)
    }

    return (
      <div className="space-y-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-copy">
            Where do you prefer to work out?
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {workoutLocations.map((location) => (
              <ChoiceCard
                checked={values.workoutLocation === location}
                key={location}
                label={location}
                name="workout-location"
                onChange={(value) => {
                  const selected = workoutLocations.find(
                    (item) => item === value,
                  )
                  if (selected) {
                    updateField('workoutLocation', selected)
                  }
                }}
                type="radio"
                value={location}
              />
            ))}
          </div>
          {errors.workoutLocation ? (
            <p className="text-xs text-red-300" role="alert">
              {errors.workoutLocation}
            </p>
          ) : null}
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-copy">
            Available workout time
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {workoutDurationOptions.map((minutes) => (
              <ChoiceCard
                checked={values.workoutDurationMinutes === String(minutes)}
                key={minutes}
                label={`${minutes} min`}
                name="workout-duration"
                onChange={(value) =>
                  updateField('workoutDurationMinutes', value)
                }
                type="radio"
                value={String(minutes)}
              />
            ))}
          </div>
          {errors.workoutDurationMinutes ? (
            <p className="text-xs text-red-300" role="alert">
              {errors.workoutDurationMinutes}
            </p>
          ) : null}
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-copy">
            Dietary preferences
          </legend>
          <p className="text-xs text-muted">
            Optional. Choose any that apply.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {dietaryPreferences.map((preference) => (
              <ChoiceCard
                checked={values.dietaryPreferences.includes(preference)}
                key={preference}
                label={preference}
                name="dietary-preferences"
                onChange={togglePreference}
                type="checkbox"
                value={preference}
              />
            ))}
          </div>
        </fieldset>

        <SelectField
          error={errors.workoutsPerWeek}
          id="profile-workout-frequency"
          label="Weekly workout frequency"
          onChange={(event) => updateField('workoutsPerWeek', event.target.value)}
          options={frequencyOptions}
          placeholder="Select days per week"
          value={values.workoutsPerWeek}
        />
      </div>
    )
  }

  return null
}
