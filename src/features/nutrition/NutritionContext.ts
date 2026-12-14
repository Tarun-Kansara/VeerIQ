import { createContext } from 'react'

export interface NutritionContextValue {
  loggedMealIds: string[]
  waterMl: number
  toggleMealLogged: (mealId: string) => void
  addWater: (amountMl: number) => void
}

export const NutritionContext =
  createContext<NutritionContextValue | null>(null)
