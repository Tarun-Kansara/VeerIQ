import { createContext } from 'react'
import type { ExerciseTrackingUnit } from './data'

export interface CompletedWorkoutExercise {
  exerciseId: string
  name: string
  trackingUnit: ExerciseTrackingUnit
  trackingValueLabel: string
  completedValues: number[]
}

export interface WorkoutCompletion {
  id: string
  planId: string
  planName: string
  completedAt: string
  durationSeconds: number
  completedSets: number
  exercises: CompletedWorkoutExercise[]
}

export type WorkoutCompletionInput = Omit<
  WorkoutCompletion,
  'id' | 'completedAt'
>

export interface WorkoutContextValue {
  completedWorkouts: WorkoutCompletion[]
  recordWorkoutCompletion: (
    completion: WorkoutCompletionInput,
  ) => WorkoutCompletion
}

export const WorkoutContext = createContext<WorkoutContextValue | null>(null)
