export const PROFILE_STEP_TITLES = [
  'Personal',
  'Category',
  'Physical',
  'Goals',
  'Preferences',
] as const

export type Gender =
  | 'Woman'
  | 'Man'
  | 'Non-binary'
  | 'Prefer not to say'

export type FitnessCategory =
  | 'Athlete'
  | 'General Fitness User'
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'

export type FitnessGoal =
  | 'Improve endurance'
  | 'Build strength'
  | 'Improve flexibility'
  | 'Improve speed'
  | 'General fitness'
  | 'Athletic performance'

export type WorkoutLocation = 'Home' | 'Gym' | 'Outdoor'

export type DietaryPreference =
  | 'No specific preference'
  | 'Vegetarian'
  | 'Vegan'
  | 'Pescatarian'
  | 'Halal'
  | 'Gluten-free'
  | 'Dairy-free'
  | 'Other'

export interface ProfileFormValues {
  fullName: string
  age: string
  gender: Gender | ''
  profileImage: File | null
  fitnessCategory: FitnessCategory | ''
  heightCm: string
  weightKg: string
  fitnessExperience: string
  activityLevel: string
  fitnessGoals: FitnessGoal[]
  workoutLocation: WorkoutLocation | ''
  workoutDurationMinutes: string
  dietaryPreferences: DietaryPreference[]
  workoutsPerWeek: string
}

export interface SavedUserProfile {
  fullName: string
  age: number
  gender: Gender | null
  profileImage: File | null
  fitnessCategory: FitnessCategory
  heightCm: number
  weightKg: number
  fitnessExperience: string
  activityLevel: string
  fitnessGoals: FitnessGoal[]
  workoutLocation: WorkoutLocation
  workoutDurationMinutes: number
  dietaryPreferences: DietaryPreference[]
  workoutsPerWeek: number
}

export type ProfileField = keyof ProfileFormValues
export type ProfileErrors = Partial<Record<ProfileField, string>>

export const fitnessCategories: FitnessCategory[] = [
  'Athlete',
  'General Fitness User',
  'Beginner',
  'Intermediate',
  'Advanced',
]

export const fitnessGoals: FitnessGoal[] = [
  'Improve endurance',
  'Build strength',
  'Improve flexibility',
  'Improve speed',
  'General fitness',
  'Athletic performance',
]

export const workoutLocations: WorkoutLocation[] = ['Home', 'Gym', 'Outdoor']

export const dietaryPreferences: DietaryPreference[] = [
  'No specific preference',
  'Vegetarian',
  'Vegan',
  'Pescatarian',
  'Halal',
  'Gluten-free',
  'Dairy-free',
  'Other',
]

export const fitnessExperienceOptions = [
  'Less than 6 months',
  '6–12 months',
  '1–3 years',
  '3+ years',
]

export const activityLevelOptions = [
  'Mostly sitting',
  'Lightly active',
  'Moderately active',
  'Very active',
]

export const workoutDurationOptions = [15, 30, 45, 60, 90, 120]
