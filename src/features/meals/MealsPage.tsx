import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Flame, ShoppingCart, Info } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Progress'
import { ProgressBar } from '@/components/ui/Progress'
import { MealTutorialModal } from '@/components/shared/MealTutorialModal'
import { useProfile } from '@/lib/hooks/useProfile'
import { useMealLogs } from '@/lib/hooks/useLogs'
import { mealsForDay } from '@/lib/data/foods'
import type { FoodItem, MealType } from '@/types'
import { celebrate } from '@/lib/utils/confetti'
import { useToast } from '@/components/shared/Toast'
import { calcBMR, calcTDEE, calcCalorieTarget } from '@/lib/calc'

const MEAL_TYPES: { key: MealType; label: string; emoji: string }[] = [
  { key: 'breakfast', label: 'Breakfast', emoji: '🍳' },
  { key: 'lunch', label: 'Lunch', emoji: '🍛' },
  { key: 'dinner', label: 'Dinner', emoji: '🍲' },
  { key: 'snack', label: 'Snack', emoji: '🥜' },
]

export default function MealsPage() {
  const { profile, currentDay } = useProfile()
  const [day, setDay] = useState(currentDay)
  const [activeType, setActiveType] = useState<MealType>('breakfast')
  const [tutorialFood, setTutorialFood] = useState<FoodItem | null>(null)
  const { logs, toggleMeal } = useMealLogs(day)
  const { show } = useToast()

  const allMealsForDay = mealsForDay(day)
  const meals = allMealsForDay.filter((m) => m.type === activeType)
  const completedCount = allMealsForDay.filter((m) => logs.some((l) => l.foodId === m.food.id && l.type === m.type && l.completed)).length

  // Calories actually consumed so far today, based on checked meals only — updates live as you toggle.
  const consumedCalories = allMealsForDay
    .filter((m) => logs.some((l) => l.foodId === m.food.id && l.type === m.type && l.completed))
    .reduce((sum, m) => sum + m.food.calories, 0)

  const calorieTarget = profile
    ? calcCalorieTarget(calcTDEE(calcBMR(profile.weightKg, profile.heightCm, profile.age, profile.gender), profile.activityLevel), profile.goal)
    : 2000

  const overBudget = consumedCalories > calorieTarget
  const calorieProgress = calorieTarget ? (consumedCalories / calorieTarget) * 100 : 0

  const handleToggle = async (foodId: string, wasCompleted: boolean) => {
    await toggleMeal(day, activeType, foodId)
    if (!wasCompleted) {
      show('Meal logged!', 'success')
      if (completedCount + 1 === allMealsForDay.length) celebrate()
    }
  }

  return (
    <div>
      <TopBar
        title="Meal Planner"
        action={
          <Link to="/shopping" className="p-1 text-(--color-primary)">
            <ShoppingCart size={20} />
          </Link>
        }
      />

      {/* Day selector */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
          <Chip key={d} active={d === day} onClick={() => setDay(d)}>
            Day {d}
          </Chip>
        ))}
      </div>

      <div className="px-4">
        {/* Calories consumed vs daily target — updates live as meals are checked off */}
        <Card className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs text-(--color-ink-muted) font-medium flex items-center gap-1">
              <Flame size={13} /> Calories {day === currentDay ? 'Today' : `Day ${day}`}
            </p>
            <span className="text-xs font-semibold text-(--color-ink-muted)">
              {completedCount}/{allMealsForDay.length} meals logged
            </span>
          </div>
          <p className="text-2xl font-extrabold text-(--color-ink)">
            {consumedCalories} <span className="text-sm font-medium text-(--color-ink-muted)">/ {calorieTarget} kcal target</span>
          </p>
          <ProgressBar percent={calorieProgress} color={overBudget ? '#EF4444' : 'var(--color-accent)'} className="mt-2" />
          {overBudget && (
            <p className="text-[11px] text-red-500 mt-1.5 font-medium">
              {consumedCalories - calorieTarget} kcal over today's target
            </p>
          )}
        </Card>

        {/* Meal type tabs */}
        <div className="flex gap-2 mb-4">
          {MEAL_TYPES.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveType(t.key)}
              className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-2xl border transition-colors ${
                activeType === t.key ? 'border-(--color-primary) bg-blue-50 dark:bg-blue-950/40' : 'border-(--color-border)'
              }`}
            >
              <span className="text-lg">{t.emoji}</span>
              <span className="text-[10px] font-semibold text-(--color-ink)">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 pb-6">
          {meals.map((m) => {
            const isDone = logs.some((l) => l.foodId === m.food.id && l.type === m.type && l.completed)
            return (
              <motion.div key={m.food.id} layout>
                <Card className={isDone ? 'opacity-70' : ''}>
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleToggle(m.food.id, isDone)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isDone ? 'bg-(--color-secondary) border-(--color-secondary)' : 'border-(--color-border)'
                      }`}
                    >
                      {isDone && <Check size={16} color="white" />}
                    </button>
                    <button className="flex-1 min-w-0 text-left" onClick={() => setTutorialFood(m.food)}>
                      <p className={`font-bold text-(--color-ink) ${isDone ? 'line-through' : ''}`}>{m.food.name}</p>
                      <p className="text-xs text-(--color-ink-muted) mt-0.5 line-clamp-2">{m.food.howToCook}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <MacroTag label={`${m.food.calories} kcal`} color="var(--color-accent)" />
                        <MacroTag label={`P ${m.food.protein}g`} color="var(--color-secondary)" />
                        <MacroTag label={`C ${m.food.carbs}g`} color="var(--color-primary)" />
                        <MacroTag label={`F ${m.food.fat}g`} color="#8B5CF6" />
                        <MacroTag label={`Rp ${m.food.price.toLocaleString('id-ID')}`} color="var(--color-ink-muted)" />
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-(--color-primary) mt-2">
                        <Info size={12} /> Tap for recipe & tutorial
                      </span>
                    </button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {tutorialFood && <MealTutorialModal food={tutorialFood} onClose={() => setTutorialFood(null)} />}
    </div>
  )
}

function MacroTag({ label, color }: { label: string; color: string }) {
  return (
    <span className="text-[10px] font-semibold px-2 py-1 rounded-full" style={{ backgroundColor: `${color}1a`, color }}>
      {label}
    </span>
  )
}
