import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Flame, Droplets, Footprints, Dumbbell, Beef, Weight, Sparkles, ChevronRight } from 'lucide-react'
import { useProfile } from '@/lib/hooks/useProfile'
import { useTodayLog, useWorkoutLogs, useMealLogs } from '@/lib/hooks/useLogs'
import { ProgressRing } from '@/components/ui/ProgressRing'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/Progress'
import { quoteOfDay } from '@/lib/data/content'
import { workoutForDay } from '@/lib/data/exercises'
import { mealsForDay } from '@/lib/data/foods'
import { calcBMR, calcTDEE, calcCalorieTarget, calcProteinTarget, calcWaterTarget, progressPercent } from '@/lib/calc'

function greeting() {
  const h = new Date().getHours()
  if (h < 11) return 'Good morning'
  if (h < 15) return 'Good afternoon'
  if (h < 19) return 'Good evening'
  return 'Good night'
}

export default function DashboardPage() {
  const { profile, currentDay } = useProfile()
  const { log, updateToday } = useTodayLog(currentDay)
  const { logs: workoutLogs } = useWorkoutLogs(currentDay)
  const { logs: mealLogs } = useMealLogs(currentDay)

  if (!profile) return null

  const todaysWorkout = workoutForDay(currentDay)
  const todaysMeals = mealsForDay(currentDay)
  const isWorkoutDay = todaysWorkout.category !== 'stretching' || currentDay % 7 !== 0

  const bmr = calcBMR(profile.weightKg, profile.heightCm, profile.age, profile.gender)
  const tdee = calcTDEE(bmr, profile.activityLevel)
  const calorieTarget = calcCalorieTarget(tdee, profile.goal)
  const proteinTarget = calcProteinTarget(profile.weightKg, profile.goal)
  const waterTarget = calcWaterTarget(profile.weightKg, isWorkoutDay)

  const caloriesConsumed = todaysMeals
    .filter((m) => mealLogs.some((l) => l.foodId === m.food.id && l.type === m.type && l.completed))
    .reduce((sum, m) => sum + m.food.calories, 0)
  const proteinConsumed = todaysMeals
    .filter((m) => mealLogs.some((l) => l.foodId === m.food.id && l.type === m.type && l.completed))
    .reduce((sum, m) => sum + m.food.protein, 0)

  const workoutDone = workoutLogs.filter((w) => w.completed).length
  const workoutTotal = todaysWorkout.exerciseIds.length

  const water = log?.waterMl ?? 0
  const steps = log?.steps ?? 0

  const addWater = () => updateToday({ waterMl: water + 250 })
  const addSteps = () => updateToday({ steps: steps + 500 })

  return (
    <div className="px-5 pt-8 safe-top">
      {/* Greeting */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-sm text-(--color-ink-muted)">{greeting()},</p>
          <h1 className="text-2xl font-extrabold text-(--color-ink)">{profile.name.split(' ')[0]} 👋</h1>
        </div>
        <Link
          to="/profile"
          className="w-11 h-11 rounded-full bg-(--color-primary) flex items-center justify-center text-white font-bold text-lg"
        >
          {profile.name.charAt(0).toUpperCase()}
        </Link>
      </div>

      {/* Progress hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-5 bg-gradient-to-br from-(--color-primary) to-(--color-primary-dark) text-white mb-4 flex items-center gap-4 relative overflow-hidden"
      >
        <Sparkles className="absolute -right-3 -top-3 opacity-20" size={90} />
        <ProgressRing percent={progressPercent(currentDay)} size={92} strokeWidth={9} color="white" trackColor="rgba(255,255,255,0.25)">
          <div className="text-center">
            <p className="text-xl font-extrabold leading-none">{currentDay}</p>
            <p className="text-[10px] opacity-80">/ 30 days</p>
          </div>
        </ProgressRing>
        <div className="flex-1">
          <p className="text-sm opacity-90">Your 30-Day Journey</p>
          <p className="text-2xl font-extrabold">{progressPercent(currentDay)}% Complete</p>
          <p className="text-xs opacity-80 mt-1">{30 - currentDay} days remaining</p>
        </div>
      </motion.div>

      {/* Today's stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Flame size={16} color="var(--color-accent)" />
            <span className="text-xs font-semibold text-(--color-ink-muted)">Calories</span>
          </div>
          <p className="text-lg font-extrabold text-(--color-ink)">
            {caloriesConsumed} <span className="text-xs font-medium text-(--color-ink-muted)">/ {calorieTarget}</span>
          </p>
          <ProgressBar percent={(caloriesConsumed / calorieTarget) * 100} color="var(--color-accent)" className="mt-2" />
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Beef size={16} color="var(--color-secondary)" />
            <span className="text-xs font-semibold text-(--color-ink-muted)">Protein</span>
          </div>
          <p className="text-lg font-extrabold text-(--color-ink)">
            {proteinConsumed}g <span className="text-xs font-medium text-(--color-ink-muted)">/ {proteinTarget}g</span>
          </p>
          <ProgressBar percent={(proteinConsumed / proteinTarget) * 100} color="var(--color-secondary)" className="mt-2" />
        </Card>
        <button onClick={addWater} className="text-left">
          <Card>
            <div className="flex items-center gap-2 mb-2">
              <Droplets size={16} color="var(--color-primary)" />
              <span className="text-xs font-semibold text-(--color-ink-muted)">Water (+250ml)</span>
            </div>
            <p className="text-lg font-extrabold text-(--color-ink)">
              {(water / 1000).toFixed(2)}L <span className="text-xs font-medium text-(--color-ink-muted)">/ {(waterTarget / 1000).toFixed(1)}L</span>
            </p>
            <ProgressBar percent={(water / waterTarget) * 100} color="var(--color-primary)" className="mt-2" />
          </Card>
        </button>
        <button onClick={addSteps} className="text-left">
          <Card>
            <div className="flex items-center gap-2 mb-2">
              <Footprints size={16} color="#8B5CF6" />
              <span className="text-xs font-semibold text-(--color-ink-muted)">Steps (+500)</span>
            </div>
            <p className="text-lg font-extrabold text-(--color-ink)">
              {steps.toLocaleString()} <span className="text-xs font-medium text-(--color-ink-muted)">/ 8,000</span>
            </p>
            <ProgressBar percent={(steps / 8000) * 100} color="#8B5CF6" className="mt-2" />
          </Card>
        </button>
      </div>

      {/* Today's workout */}
      <Link to="/workout">
        <Card className="mb-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center shrink-0">
            <Dumbbell size={22} color="var(--color-accent)" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-(--color-ink-muted) font-medium">Today's Workout</p>
            <p className="font-bold text-(--color-ink) truncate">{todaysWorkout.title}</p>
            <ProgressBar percent={workoutTotal ? (workoutDone / workoutTotal) * 100 : 0} color="var(--color-accent)" className="mt-1.5" />
          </div>
          <ChevronRight size={18} className="text-(--color-ink-muted) shrink-0" />
        </Card>
      </Link>

      {/* Weight */}
      <Link to="/tracker">
        <Card className="mb-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
            <Weight size={22} color="var(--color-primary)" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-(--color-ink-muted) font-medium">Current Weight</p>
            <p className="font-bold text-(--color-ink)">
              {profile.weightKg} kg <span className="text-xs font-normal text-(--color-ink-muted)">→ target {profile.targetWeightKg} kg</span>
            </p>
          </div>
          <ChevronRight size={18} className="text-(--color-ink-muted) shrink-0" />
        </Card>
      </Link>

      {/* Quote */}
      <div className="rounded-2xl bg-gradient-to-br from-(--color-secondary) to-emerald-600 p-4 text-white mb-4">
        <p className="text-xs font-semibold opacity-80 mb-1">DAILY MOTIVATION</p>
        <p className="text-sm font-medium leading-relaxed">"{quoteOfDay(currentDay)}"</p>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-2.5 mb-6">
        <QuickAction to="/meals" label="Meals" emoji="🍽️" />
        <QuickAction to="/tracker" label="Tracker" emoji="📏" />
        <QuickAction to="/reports" label="Reports" emoji="📊" />
      </div>
    </div>
  )
}

function QuickAction({ to, label, emoji }: { to: string; label: string; emoji: string }) {
  return (
    <Link to={to} className="card flex flex-col items-center justify-center gap-1.5 py-4">
      <span className="text-xl">{emoji}</span>
      <span className="text-xs font-semibold text-(--color-ink)">{label}</span>
    </Link>
  )
}
