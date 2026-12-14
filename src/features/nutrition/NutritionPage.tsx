import {
  Check,
  Clock3,
  Droplets,
  Flame,
  Leaf,
  Plus,
  Utensils,
  X,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DashboardShell } from '../dashboard/components/DashboardShell'
import {
  getMealNutrition,
  getFoodNutrition,
  nutritionTargets,
  sampleMealPlan,
  sampleNutritionRecommendations,
} from './data'
import type { FoodItem, MealPlanEntry } from './data'
import { useNutritionTracker } from './useNutritionTracker'

const tooltipStyle = {
  backgroundColor: '#11191a',
  border: '1px solid #263132',
  borderRadius: '12px',
  color: '#f3f7f5',
  fontSize: '12px',
}

const mealColors = ['#c4f34b', '#62d7e5', '#a78bfa', '#fb923c']

function sumNutrition(meals: MealPlanEntry[]) {
  return meals.reduce(
    (total, meal) => {
      const values = getMealNutrition(meal)
      return {
        calories: total.calories + values.calories,
        protein: total.protein + values.protein,
        carbohydrates: total.carbohydrates + values.carbohydrates,
        fat: total.fat + values.fat,
      }
    },
    { calories: 0, protein: 0, carbohydrates: 0, fat: 0 },
  )
}

function NutritionProgress({
  label,
  value,
  target,
  unit,
  color,
  barColor,
  icon,
}: {
  label: string
  value: number
  target: number
  unit: string
  color: string
  barColor: string
  icon?: ReactNode
}) {
  const percent = Math.round((value / target) * 100)
  const fillPercent = Math.min(100, percent)
  const remaining = Math.max(0, target - value)

  return (
    <Card as="article" className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-muted">
            {label.toUpperCase()}
          </p>
          <p className="mt-2 text-2xl font-semibold text-copy">
            {value.toLocaleString()}
            <span className="ml-1 text-sm font-medium text-muted">
              {unit}
            </span>
          </p>
        </div>
        {icon ? (
          <span
            className={`grid size-9 place-items-center rounded-xl border border-line bg-ink-950/40 ${color}`}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <div className="mt-4">
        <div
          aria-label={`${label}: ${value} of ${target} ${unit}, ${percent}%`}
          aria-valuemax={target}
          aria-valuemin={0}
          aria-valuenow={Math.min(value, target)}
          className="h-2 overflow-hidden rounded-full bg-ink-950/70"
          role="progressbar"
        >
          <div
            className="h-full rounded-full transition-[width]"
            style={{ backgroundColor: barColor, width: `${fillPercent}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-muted">
          <span>Estimated target: {target.toLocaleString()} {unit}</span>
          <span>
            {remaining > 0
              ? `${remaining} ${unit} to target`
              : value > target
                ? 'Above sample target'
                : 'Target reached'}
          </span>
        </div>
      </div>
    </Card>
  )
}

function MacroTargetChart({
  protein,
  carbohydrates,
  fat,
}: {
  protein: number
  carbohydrates: number
  fat: number
}) {
  const chartData = [
    {
      nutrient: 'Protein',
      percent: Math.min(
        100,
        Math.round((protein / nutritionTargets.protein) * 100),
      ),
    },
    {
      nutrient: 'Carbs',
      percent: Math.min(
        100,
        Math.round((carbohydrates / nutritionTargets.carbohydrates) * 100),
      ),
    },
    {
      nutrient: 'Fat',
      percent: Math.min(100, Math.round((fat / nutritionTargets.fat) * 100)),
    },
  ]

  return (
    <Card as="section" className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            MACRONUTRIENTS
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Progress toward sample targets
          </h2>
        </div>
        <Badge tone="neutral">Estimated</Badge>
      </div>
      <div
        aria-label="Bar chart showing estimated progress toward protein, carbohydrate, and fat targets"
        className="mt-4 h-56 w-full"
        role="img"
      >
        <ResponsiveContainer height="100%" width="100%">
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ top: 4, right: 12, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#263132"
              strokeDasharray="3 5"
              vertical
            />
            <XAxis
              axisLine={false}
              domain={[0, 100]}
              tick={{ fill: '#71817e', fontSize: 10 }}
              tickFormatter={(value: number) => `${value}%`}
              tickLine={false}
              type="number"
            />
            <YAxis
              axisLine={false}
              dataKey="nutrient"
              tick={{ fill: '#9aa9a6', fontSize: 11 }}
              tickLine={false}
              type="category"
              width={76}
            />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value) => [`${value}%`, 'Estimated target']}
              labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
            />
            <Bar
              dataKey="percent"
              fill="#62d7e5"
              maxBarSize={24}
              name="Estimated target"
              radius={[0, 6, 6, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-[11px] leading-5 text-muted">
        Percentages use sample targets, not personal nutrition requirements.
      </p>
    </Card>
  )
}

function MealEnergyChart({ meals }: { meals: MealPlanEntry[] }) {
  const data = meals.map((meal) => ({
    category: meal.category,
    calories: getMealNutrition(meal).calories,
  }))
  const totalCalories = data.reduce((total, item) => total + item.calories, 0)

  return (
    <Card as="section" className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            MEAL BREAKDOWN
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Estimated calories by meal
          </h2>
        </div>
        <Badge tone="neutral">Sample log</Badge>
      </div>
      <div className="relative mt-2 h-60 w-full">
        <div
          aria-label="Donut chart showing estimated calories from logged meal categories"
          className="h-full w-full"
          role="img"
        >
          <ResponsiveContainer height="100%" width="100%">
            <PieChart accessibilityLayer>
              <Pie
                data={data}
                dataKey="calories"
                innerRadius="58%"
                nameKey="category"
                outerRadius="82%"
                paddingAngle={3}
                stroke="none"
              >
                {data.map((item, index) => (
                  <Cell
                    fill={mealColors[index % mealColors.length]}
                    key={item.category}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [`${value} kcal`, 'Estimated energy']}
                labelStyle={{ color: '#9aa9a6', marginBottom: 4 }}
              />
              <Legend
                formatter={(value) => (
                  <span className="text-xs text-muted">{value}</span>
                )}
                iconType="circle"
                wrapperStyle={{ fontSize: '11px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="pointer-events-none absolute inset-0 grid place-items-center pb-6">
          <div className="text-center">
            <p className="text-2xl font-semibold text-copy">
              {totalCalories.toLocaleString()}
            </p>
            <p className="text-[10px] text-muted">sample kcal</p>
          </div>
        </div>
      </div>
      <p className="text-[11px] leading-5 text-muted">
        Updates when you log or remove one of the sample meals.
      </p>
    </Card>
  )
}

function WaterTracker({
  waterMl,
  onAddWater,
}: {
  waterMl: number
  onAddWater: (amountMl: number) => void
}) {
  const [notice, setNotice] = useState('')
  const progress = Math.min(
    100,
    Math.round((waterMl / nutritionTargets.waterMl) * 100),
  )

  function addWater(amountMl: number) {
    onAddWater(amountMl)
    setNotice(`${amountMl} ml added to this session's sample tracker.`)
  }

  return (
    <Card as="section" className="border-cyan/15 bg-gradient-to-br from-cyan/[0.05] to-surface">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            HYDRATION
          </p>
          <h2 className="mt-1 text-lg font-semibold text-copy">
            Water intake tracker
          </h2>
        </div>
        <span className="grid size-10 place-items-center rounded-xl border border-cyan/20 bg-cyan/10 text-cyan">
          <Droplets aria-hidden="true" size={19} />
        </span>
      </div>
      <div className="mt-5 flex items-end gap-2">
        <p className="text-4xl font-semibold tracking-tight text-copy">
          {(waterMl / 1000).toFixed(2)}
        </p>
        <p className="pb-1 text-sm text-muted">
          L / {(nutritionTargets.waterMl / 1000).toFixed(1)} L sample goal
        </p>
      </div>
      <div
        aria-label={`Water intake ${waterMl} of ${nutritionTargets.waterMl} ml, ${progress}%`}
        aria-valuemax={nutritionTargets.waterMl}
        aria-valuemin={0}
        aria-valuenow={Math.min(waterMl, nutritionTargets.waterMl)}
        className="mt-4 h-2 overflow-hidden rounded-full bg-ink-950/70"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-cyan transition-[width]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[250, 500].map((amount) => (
          <Button
            key={amount}
            onClick={() => addWater(amount)}
            variant="secondary"
          >
            <Plus aria-hidden="true" className="mr-1" size={15} />
            {amount} ml
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 min-h-5 text-xs text-cyan">
        {notice || 'Water total is an example tracker value.'}
      </p>
    </Card>
  )
}

function MealCard({
  isLogged,
  meal,
  onToggle,
  onViewFood,
}: {
  isLogged: boolean
  meal: MealPlanEntry
  onToggle: (mealId: string) => void
  onViewFood: (food: FoodItem) => void
}) {
  const totals = getMealNutrition(meal)

  return (
    <Card as="article" className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-muted">
            {meal.category.toUpperCase()}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-copy">{meal.title}</h3>
        </div>
        <Badge tone={isLogged ? 'lime' : 'neutral'}>
          {isLogged ? 'Logged · sample' : 'Estimated'}
        </Badge>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{meal.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        <span className="font-semibold text-copy">
          ~{totals.calories} kcal
        </span>
        <span>P {totals.protein} g</span>
        <span>C {totals.carbohydrates} g</span>
        <span>F {totals.fat} g</span>
      </div>
      <ul className="mt-4 space-y-2 border-t border-line pt-4">
        {meal.foods.map((food) => (
          <li
            className="flex flex-wrap items-center justify-between gap-2"
            key={food.id}
          >
            <div className="min-w-0">
              <p className="truncate text-sm text-copy">{food.name}</p>
              <p className="text-[11px] text-muted">{food.serving}</p>
            </div>
            <Button
              className="min-h-8 px-2.5 py-1 text-xs"
              onClick={() => onViewFood(food)}
              variant="ghost"
            >
              Food details
            </Button>
          </li>
        ))}
      </ul>
      <Button
        className="mt-5 w-full"
        onClick={() => onToggle(meal.id)}
        variant={isLogged ? 'secondary' : 'primary'}
      >
        {isLogged ? (
          <>
            <Check aria-hidden="true" className="mr-2" size={15} />
            Remove from log
          </>
        ) : (
          <>
            <Plus aria-hidden="true" className="mr-2" size={15} />
            Log meal
          </>
        )}
      </Button>
    </Card>
  )
}

function FoodDetailsDialog({
  food,
  onClose,
}: {
  food: FoodItem
  onClose: () => void
}) {
  const nutrition = getFoodNutrition(food)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        aria-labelledby="food-details-title"
        aria-modal="true"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-cyan">
              FOOD DETAILS · ESTIMATED
            </p>
            <h2
              className="mt-2 text-xl font-semibold text-copy"
              id="food-details-title"
            >
              {food.name}
            </h2>
            <p className="mt-1 text-sm text-muted">{food.serving}</p>
          </div>
          <button
            aria-label="Close food details"
            autoFocus
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:text-copy focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">{food.description}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ['Calories', `${nutrition.calories} kcal`],
            ['Protein', `${nutrition.protein} g`],
            ['Carbohydrates', `${nutrition.carbohydrates} g`],
            ['Fat', `${nutrition.fat} g`],
          ].map(([label, value]) => (
            <div
              className="rounded-xl border border-line bg-ink-950/40 p-3"
              key={label}
            >
              <p className="text-[11px] text-muted">{label}</p>
              <p className="mt-1 text-sm font-semibold text-copy">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-copy">Ingredients</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {food.ingredients.map((ingredient) => (
              <li key={ingredient}>
                <Badge tone="neutral">{ingredient}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
          Nutrition figures are estimates for this sample serving. Actual
          values vary by brand, preparation, and portion size.
        </p>
      </section>
    </div>
  )
}

export function NutritionPage() {
  const { addWater, loggedMealIds, toggleMealLogged, waterMl } =
    useNutritionTracker()
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null)
  const mealsLogged = useMemo(
    () => sampleMealPlan.filter((meal) => loggedMealIds.includes(meal.id)),
    [loggedMealIds],
  )
  const intake = useMemo(() => sumNutrition(mealsLogged), [mealsLogged])

  return (
    <DashboardShell>
      <div className="space-y-8 pb-4 sm:space-y-10">
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge className="mb-4" tone="cyan">
              NUTRITION DASHBOARD
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-copy sm:text-4xl">
              Fuel your day with balance.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              Track sample meals and hydration with clear estimates. Adjust
              portions and choices to suit your own routine.
            </p>
          </div>
          <Badge tone="neutral">ESTIMATED SAMPLE DATA</Badge>
        </section>

        <div className="rounded-xl border border-cyan/20 bg-cyan/5 px-4 py-3 text-xs leading-5 text-muted">
          Nutrition values and targets are estimates for demonstration only.
          They are not personalized, and this module does not provide medical
          advice.
        </div>

        <section aria-label="Daily nutrition overview">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] text-muted">
                TODAY · ESTIMATES
              </p>
              <h2 className="mt-1 text-xl font-semibold text-copy">
                Daily nutrition overview
              </h2>
            </div>
            <span className="text-xs text-muted">
              Based on sample meals marked as logged
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <NutritionProgress
              color="text-orange-300"
              barColor="#fb923c"
              icon={<Flame aria-hidden="true" size={17} />}
              label="Calories"
              target={nutritionTargets.calories}
              unit="kcal"
              value={intake.calories}
            />
            <NutritionProgress
              color="text-lime"
              barColor="#c4f34b"
              label="Protein"
              target={nutritionTargets.protein}
              unit="g"
              value={intake.protein}
            />
            <NutritionProgress
              color="text-cyan"
              barColor="#62d7e5"
              label="Carbohydrates"
              target={nutritionTargets.carbohydrates}
              unit="g"
              value={intake.carbohydrates}
            />
            <NutritionProgress
              color="text-violet-300"
              barColor="#a78bfa"
              label="Fat"
              target={nutritionTargets.fat}
              unit="g"
              value={intake.fat}
            />
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <MacroTargetChart
            carbohydrates={intake.carbohydrates}
            fat={intake.fat}
            protein={intake.protein}
          />
          <MealEnergyChart meals={mealsLogged} />
        </section>

        <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <WaterTracker onAddWater={addWater} waterMl={waterMl} />
          <Card as="section" className="border-line">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-muted">
                  TRACKED MEALS
                </p>
                <h2 className="mt-1 text-lg font-semibold text-copy">
                  Sample intake log
                </h2>
              </div>
              <Utensils aria-hidden="true" className="text-lime" size={19} />
            </div>
            {mealsLogged.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {mealsLogged.map((meal) => (
                  <li
                    className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ink-950/30 p-3"
                    key={meal.id}
                  >
                    <div className="min-w-0">
                      <p className="text-xs text-muted">{meal.category}</p>
                      <p className="truncate text-sm font-medium text-copy">
                        {meal.title}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-lime">
                      ~{getMealNutrition(meal).calories} kcal
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                No meals are logged. Add one from the meal planner below.
              </p>
            )}
            <p className="mt-4 border-t border-line pt-3 text-[11px] leading-5 text-muted">
              These sample entries are editable in the meal planner and are
              held in app state only.
            </p>
          </Card>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.15em] text-muted">
                MEAL PLANNER
              </p>
              <h2 className="mt-1 text-xl font-semibold text-copy">
                Breakfast, lunch, snacks & dinner
              </h2>
            </div>
            <Badge tone="neutral">
              <Clock3 aria-hidden="true" className="mr-1.5" size={13} />
              Sample menu
            </Badge>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {sampleMealPlan.map((meal) => (
              <MealCard
                isLogged={loggedMealIds.includes(meal.id)}
                key={meal.id}
                meal={meal}
                onToggle={toggleMealLogged}
                onViewFood={setSelectedFood}
              />
            ))}
          </div>
          <p className="mt-3 text-[11px] leading-5 text-muted">
            Meal values are estimated examples and may not match your portions
            or product labels.
          </p>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-xs font-semibold tracking-[0.15em] text-muted">
              GENERAL IDEAS · NOT MEDICAL ADVICE
            </p>
            <h2 className="mt-1 text-xl font-semibold text-copy">
              Nutrition recommendations
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {sampleNutritionRecommendations.map((recommendation) => (
              <Card as="article" key={recommendation.title}>
                <span className="grid size-9 place-items-center rounded-xl border border-lime/15 bg-lime/10 text-lime">
                  <Leaf aria-hidden="true" size={17} />
                </span>
                <h3 className="mt-4 font-semibold text-copy">
                  {recommendation.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {recommendation.description}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </div>
      {selectedFood ? (
        <FoodDetailsDialog
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      ) : null}
    </DashboardShell>
  )
}
