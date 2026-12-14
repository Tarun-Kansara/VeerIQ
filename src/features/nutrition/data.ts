export interface FoodItem {
  id: string
  name: string
  serving: string
  calories: number
  protein: number
  carbohydrates: number
  fat: number
  description: string
  ingredients: string[]
}

export interface MealPlanEntry {
  id: string
  category: 'Breakfast' | 'Lunch' | 'Snacks' | 'Dinner'
  title: string
  description: string
  foods: FoodItem[]
}

export interface NutritionValues {
  calories: number
  protein: number
  carbohydrates: number
  fat: number
}

export const nutritionTargets = {
  calories: 2200,
  protein: 140,
  carbohydrates: 230,
  fat: 70,
  waterMl: 2200,
} as const

export const sampleMealPlan: MealPlanEntry[] = [
  {
    id: 'breakfast',
    category: 'Breakfast',
    title: 'Greek yogurt oats bowl',
    description: 'Oats, yogurt, banana, and a small spoon of nut butter.',
    foods: [
      {
        id: 'rolled-oats',
        name: 'Rolled oats',
        serving: '40 g dry',
        calories: 150,
        protein: 5,
        carbohydrates: 27,
        fat: 3,
        description: 'A warm whole-grain base for a simple breakfast bowl.',
        ingredients: ['Rolled oats', 'Water or milk'],
      },
      {
        id: 'greek-yogurt',
        name: 'Plain Greek yogurt',
        serving: '170 g',
        calories: 130,
        protein: 20,
        carbohydrates: 8,
        fat: 0,
        description: 'A plain yogurt topping for texture and protein.',
        ingredients: ['Plain Greek yogurt'],
      },
      {
        id: 'banana',
        name: 'Banana',
        serving: '1 medium',
        calories: 105,
        protein: 1,
        carbohydrates: 27,
        fat: 0,
        description: 'Fresh sliced banana adds natural sweetness.',
        ingredients: ['Banana'],
      },
      {
        id: 'peanut-butter',
        name: 'Peanut butter',
        serving: '1 tbsp',
        calories: 95,
        protein: 4,
        carbohydrates: 3,
        fat: 8,
        description: 'A small spoonful adds a nutty finish.',
        ingredients: ['Peanuts'],
      },
    ],
  },
  {
    id: 'lunch',
    category: 'Lunch',
    title: 'Chicken quinoa bowl',
    description: 'Chicken, quinoa, greens, and a light dressing.',
    foods: [
      {
        id: 'chicken-breast',
        name: 'Grilled chicken breast',
        serving: '120 g cooked',
        calories: 220,
        protein: 42,
        carbohydrates: 0,
        fat: 5,
        description: 'Simply seasoned cooked chicken served over grains.',
        ingredients: ['Chicken breast', 'Herbs and seasoning'],
      },
      {
        id: 'quinoa',
        name: 'Cooked quinoa',
        serving: '150 g',
        calories: 185,
        protein: 7,
        carbohydrates: 34,
        fat: 3,
        description: 'A fluffy grain base for a balanced lunch bowl.',
        ingredients: ['Quinoa', 'Water'],
      },
      {
        id: 'greens-dressing',
        name: 'Greens and dressing',
        serving: '1 bowl',
        calories: 160,
        protein: 2,
        carbohydrates: 8,
        fat: 13,
        description: 'Mixed greens with a small amount of vinaigrette.',
        ingredients: ['Mixed greens', 'Tomato', 'Vinaigrette'],
      },
    ],
  },
  {
    id: 'snacks',
    category: 'Snacks',
    title: 'Cottage cheese & berries',
    description: 'A quick snack with cottage cheese and mixed berries.',
    foods: [
      {
        id: 'cottage-cheese',
        name: 'Cottage cheese',
        serving: '150 g',
        calories: 160,
        protein: 20,
        carbohydrates: 8,
        fat: 5,
        description: 'A cool, savory base for a small snack.',
        ingredients: ['Cottage cheese'],
      },
      {
        id: 'mixed-berries',
        name: 'Mixed berries',
        serving: '100 g',
        calories: 70,
        protein: 1,
        carbohydrates: 17,
        fat: 0,
        description: 'A fresh fruit topping for color and sweetness.',
        ingredients: ['Strawberries', 'Blueberries', 'Raspberries'],
      },
    ],
  },
  {
    id: 'dinner',
    category: 'Dinner',
    title: 'Salmon, rice & broccoli',
    description: 'Baked salmon with brown rice and steamed broccoli.',
    foods: [
      {
        id: 'salmon',
        name: 'Baked salmon',
        serving: '130 g cooked',
        calories: 280,
        protein: 34,
        carbohydrates: 0,
        fat: 15,
        description: 'A simply baked salmon portion with herbs and lemon.',
        ingredients: ['Salmon', 'Lemon', 'Herbs'],
      },
      {
        id: 'brown-rice',
        name: 'Brown rice',
        serving: '150 g cooked',
        calories: 216,
        protein: 5,
        carbohydrates: 45,
        fat: 2,
        description: 'A warm whole-grain side.',
        ingredients: ['Brown rice', 'Water'],
      },
      {
        id: 'broccoli',
        name: 'Steamed broccoli',
        serving: '100 g',
        calories: 55,
        protein: 4,
        carbohydrates: 11,
        fat: 0,
        description: 'Steamed broccoli served as a vegetable side.',
        ingredients: ['Broccoli'],
      },
    ],
  },
]

export const sampleNutritionRecommendations = [
  {
    title: 'Build a balanced plate',
    description:
      'A sample idea: combine a protein source, a grain or starchy food, and vegetables when it suits your preferences.',
  },
  {
    title: 'Keep hydration visible',
    description:
      'A water bottle nearby can make it easier to notice and record drinks throughout the day.',
  },
  {
    title: 'Choose flexible routines',
    description:
      'Meal timing and food choices can vary. Use the planner as an editable example, not a strict prescription.',
  },
] as const

export function getFoodNutrition(food: FoodItem): NutritionValues {
  return {
    calories: food.calories,
    protein: food.protein,
    carbohydrates: food.carbohydrates,
    fat: food.fat,
  }
}

export function getMealNutrition(meal: MealPlanEntry): NutritionValues {
  return meal.foods.reduce<NutritionValues>(
    (total, food) => ({
      calories: total.calories + food.calories,
      protein: total.protein + food.protein,
      carbohydrates: total.carbohydrates + food.carbohydrates,
      fat: total.fat + food.fat,
    }),
    { calories: 0, protein: 0, carbohydrates: 0, fat: 0 },
  )
}
