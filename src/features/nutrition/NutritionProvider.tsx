import { useState } from 'react'
import type { PropsWithChildren } from 'react'
import { NutritionContext } from './NutritionContext'

export function NutritionProvider({ children }: PropsWithChildren) {
  const [loggedMealIds, setLoggedMealIds] = useState<string[]>([
    'breakfast',
    'lunch',
  ])
  const [waterMl, setWaterMl] = useState(900)

  function toggleMealLogged(mealId: string) {
    setLoggedMealIds((current) =>
      current.includes(mealId)
        ? current.filter((id) => id !== mealId)
        : [...current, mealId],
    )
  }

  function addWater(amountMl: number) {
    if (!Number.isInteger(amountMl) || amountMl < 1) {
      throw new Error('Water additions must be a positive whole number of ml.')
    }
    setWaterMl((current) => current + amountMl)
  }

  return (
    <NutritionContext.Provider
      value={{ loggedMealIds, waterMl, toggleMealLogged, addWater }}
    >
      {children}
    </NutritionContext.Provider>
  )
}
