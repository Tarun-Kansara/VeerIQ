import { useState } from 'react'
import type { PropsWithChildren } from 'react'
import { WorkoutContext } from './WorkoutContext'
import type { WorkoutCompletion, WorkoutCompletionInput } from './WorkoutContext'

export function WorkoutProvider({ children }: PropsWithChildren) {
  const [completedWorkouts, setCompletedWorkouts] = useState<
    WorkoutCompletion[]
  >([])

  function recordWorkoutCompletion(completion: WorkoutCompletionInput) {
    const savedCompletion: WorkoutCompletion = {
      ...completion,
      id: `workout-${Date.now()}`,
      completedAt: new Date().toISOString(),
    }
    setCompletedWorkouts((items) => [savedCompletion, ...items])
    return savedCompletion
  }

  return (
    <WorkoutContext.Provider
      value={{ completedWorkouts, recordWorkoutCompletion }}
    >
      {children}
    </WorkoutContext.Provider>
  )
}
