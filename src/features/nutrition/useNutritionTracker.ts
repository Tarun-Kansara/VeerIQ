import { useContext } from 'react'
import { NutritionContext } from './NutritionContext'

export function useNutritionTracker() {
  const context = useContext(NutritionContext)
  if (!context) {
    throw new Error(
      'useNutritionTracker must be used within a NutritionProvider.',
    )
  }
  return context
}
