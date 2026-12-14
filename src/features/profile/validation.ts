import type { ProfileErrors, ProfileFormValues } from './types'
import {
  activityLevelOptions,
  fitnessCategories,
  fitnessExperienceOptions,
  workoutDurationOptions,
  workoutLocations,
} from './types'

export function validateProfileStep(
  stepIndex: number,
  values: ProfileFormValues,
): ProfileErrors {
  const errors: ProfileErrors = {}

  switch (stepIndex) {
    case 0: {
      const age = Number(values.age)
      if (values.fullName.trim().length < 2) {
        errors.fullName = 'Enter your full name.'
      }
      if (!Number.isInteger(age) || age < 1 || age > 120) {
        errors.age = 'Enter an age from 1 to 120.'
      }
      if (
        values.profileImage &&
        !values.profileImage.type.startsWith('image/')
      ) {
        errors.profileImage = 'Choose an image file.'
      } else if (values.profileImage && values.profileImage.size > 5 * 1024 * 1024) {
        errors.profileImage = 'Choose an image smaller than 5 MB.'
      }
      break
    }
    case 1:
      if (
        !values.fitnessCategory ||
        !fitnessCategories.includes(values.fitnessCategory)
      ) {
        errors.fitnessCategory = 'Choose the category that fits you best.'
      }
      break
    case 2: {
      const height = Number(values.heightCm)
      const weight = Number(values.weightKg)
      if (!Number.isFinite(height) || height < 80 || height > 250) {
        errors.heightCm = 'Enter a height from 80 to 250 cm.'
      }
      if (!Number.isFinite(weight) || weight < 20 || weight > 400) {
        errors.weightKg = 'Enter a weight from 20 to 400 kg.'
      }
      if (!fitnessExperienceOptions.includes(values.fitnessExperience)) {
        errors.fitnessExperience = 'Select your fitness experience.'
      }
      if (!activityLevelOptions.includes(values.activityLevel)) {
        errors.activityLevel = 'Select your activity level.'
      }
      break
    }
    case 3:
      if (values.fitnessGoals.length === 0) {
        errors.fitnessGoals = 'Choose at least one fitness goal.'
      }
      break
    case 4:
      if (
        !values.workoutLocation ||
        !workoutLocations.includes(values.workoutLocation)
      ) {
        errors.workoutLocation = 'Choose a workout location.'
      }
      if (
        !workoutDurationOptions.some(
          (minutes) => String(minutes) === values.workoutDurationMinutes,
        )
      ) {
        errors.workoutDurationMinutes = 'Choose your available workout time.'
      }
      const workoutsPerWeek = Number(values.workoutsPerWeek)
      if (
        !Number.isInteger(workoutsPerWeek) ||
        workoutsPerWeek < 1 ||
        workoutsPerWeek > 7
      ) {
        errors.workoutsPerWeek = 'Choose a weekly workout frequency.'
      }
      break
    default:
      throw new Error(`Unknown profile setup step: ${stepIndex}`)
  }

  return errors
}
