import { useContext } from 'react'
import { WorkoutContext } from './WorkoutContext'

export function useWorkoutHistory() {
  const context = useContext(WorkoutContext)
  if (!context) {
    throw new Error('useWorkoutHistory must be used within a WorkoutProvider.')
  }
  return context
}
