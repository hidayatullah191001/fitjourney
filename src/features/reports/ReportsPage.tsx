import { useState } from 'react'
import { FileDown, FileSpreadsheet, FileJson, FileText } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card, SectionTitle } from '@/components/ui/Card'
import { Chip, StatPill } from '@/components/ui/Progress'
import { useProfile } from '@/lib/hooks/useProfile'
import { useAllDailyLogs, useAllHabitLogs, useWeightEntries } from '@/lib/hooks/useLogs'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import { calcBMI, calcBMR, calcTDEE, calcCalorieTarget, calcProteinTarget, calcWaterTarget, bmiCategory } from '@/lib/calc'
import { WORKOUT_PROGRAM } from '@/lib/data/exercises'
import { mealsForDay } from '@/lib/data/foods'
import { WeightLineChart } from './charts/WeightLineChart'
import { IntakeLineChart } from './charts/IntakeLineChart'
import { WorkoutBarChart, CaloriesBarChart } from './charts/BarCharts'
import { MacroPieChart } from './charts/MacroPieChart'
import { CategoryRadarChart, WeightVsIntakeScatter } from './charts/RadarScatterCharts'
import { HabitHeatmap } from './charts/HabitHeatmap'
import { exportJSON, exportExcel, exportPDFReport, exportWeightCSV } from '@/lib/export'
import { useToast } from '@/components/shared/Toast'
import type { WorkoutCategory } from '@/types'

const TABS = ['Overview', 'Nutrition', 'Workout', 'Habits'] as const
type Tab = (typeof TABS)[number]

const CATEGORY_LABELS: Record<WorkoutCategory, string> = {
  upper_body: 'Upper Body',
  lower_body: 'Lower Body',
  full_body: 'Full Body',
  stretching: 'Flexibility',
  posture: 'Core & Posture',
}

export default function ReportsPage() {
  const [tab, setTab] = useState<Tab>('Overview')
  const { profile, currentDay } = useProfile()
  const dailyLogs = useAllDailyLogs()
  const habitLogs = useAllHabitLogs()
  const { entries: weightEntries } = useWeightEntries()
  const workoutLogs = useLiveQuery(() => db.workoutLogs.toArray(), []) ?? []
  const mealLogs = useLiveQuery(() => db.mealLogs.toArray(), []) ?? []
  const { show } = useToast()

  if (!profile) return null

  const bmi = calcBMI(profile.weightKg, profile.heightCm)
  const bmr = calcBMR(profile.weightKg, profile.heightCm, profile.age, profile.gender)
  const tdee = calcTDEE(bmr, profile.activityLevel)
  const calorieTarget = calcCalorieTarget(tdee, profile.goal)
  const proteinTarget = calcProteinTarget(profile.weightKg, profile.goal)
  const waterTarget = calcWaterTarget(profile.weightKg, true)
  const category = bmiCategory(bmi)

  const stats = { bmi, bmr, tdee, calorieTarget }

  // Workout completion per day
  const workoutCompletionByDay = WORKOUT_PROGRAM.filter((w) => w.day <= currentDay).map((w) => ({
    day: w.day,
    total: w.exerciseIds.length,
    completed: workoutLogs.filter((l) => l.day === w.day && l.completed).length,
  }))

  // Calories consumed per day
  const caloriesByDay = Array.from({ length: currentDay }, (_, i) => i + 1).map((day) => {
    const meals = mealsForDay(day)
    const calories = meals
      .filter((m) => mealLogs.some((l) => l.day === day && l.type === m.type && l.foodId === m.food.id && l.completed))
      .reduce((s, m) => s + m.food.calories, 0)
    return { day, calories }
  })

  // Macro totals across logged meals
  const macroTotals = mealLogs
    .filter((l) => l.completed)
    .reduce(
      (acc, l) => {
        const meal = mealsForDay(l.day).find((m) => m.type === l.type && m.food.id === l.foodId)
        if (meal) {
          acc.protein += meal.food.protein
          acc.carbs += meal.food.carbs
          acc.fat += meal.food.fat
        }
        return acc
      },
      { protein: 0, carbs: 0, fat: 0 }
    )

  // Radar: completion % by category
  const categories: WorkoutCategory[] = ['upper_body', 'lower_body', 'full_body', 'stretching', 'posture']
  const radarData = categories.map((cat) => {
    const daysInCat = WORKOUT_PROGRAM.filter((w) => w.category === cat && w.day <= currentDay)
    let total = 0
    let done = 0
    daysInCat.forEach((w) => {
      total += w.exerciseIds.length
      done += workoutLogs.filter((l) => l.day === w.day && l.completed && w.exerciseIds.includes(l.exerciseId)).length
    })
    return { category: CATEGORY_LABELS[cat], value: total ? Math.round((done / total) * 100) : 0 }
  })

  // Scatter: weight vs calories/protein (match by day->date roughly using log order)
  const scatterCalories = weightEntries
    .map((w) => {
      const dayEntry = dailyLogs.find((d) => d.date === w.date)
      const cal = dayEntry ? caloriesByDay.find((c) => c.day === dayEntry.day)?.calories : undefined
      return cal !== undefined ? { weight: w.weightKg, y: cal } : null
    })
    .filter(Boolean) as { weight: number; y: number }[]

  const habitsByDay = new Map(habitLogs.map((h) => [h.day, h]))

  const handleExport = async (type: 'pdf' | 'excel' | 'json' | 'csv') => {
    try {
      if (type === 'json') await exportJSON()
      else if (type === 'excel') await exportExcel()
      else if (type === 'csv') exportWeightCSV(weightEntries)
      else await exportPDFReport({ profile, currentDay, weightEntries, workoutLogs, mealLogs, stats })
      show('Export ready — check your downloads.', 'success')
    } catch {
      show('Export failed. Try again.', 'warning')
    }
  }

  return (
    <div>
      <TopBar title="Reports" />

      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        {TABS.map((t) => (
          <Chip key={t} active={tab === t} onClick={() => setTab(t)}>
            {t}
          </Chip>
        ))}
      </div>

      <div className="px-4 pb-6 flex flex-col gap-4">
        {tab === 'Overview' && (
          <>
            <div className="grid grid-cols-2 gap-2.5">
              <StatPill label="BMI" value={`${bmi} · ${category.label}`} color={category.color} />
              <StatPill label="BMR" value={`${bmr} kcal`} />
              <StatPill label="TDEE" value={`${tdee} kcal`} />
              <StatPill label="Calorie Target" value={`${calorieTarget} kcal`} color="var(--color-accent)" />
              <StatPill label="Protein Target" value={`${proteinTarget} g`} color="var(--color-secondary)" />
              <StatPill label="Water Target" value={`${(waterTarget / 1000).toFixed(1)} L`} color="var(--color-primary)" />
            </div>

            <Card>
              <SectionTitle title="Weight Trend" />
              {weightEntries.length > 1 ? (
                <WeightLineChart data={weightEntries} />
              ) : (
                <p className="text-sm text-(--color-ink-muted) text-center py-10">Log weight on 2+ days to see your trend.</p>
              )}
            </Card>

            <Card>
              <SectionTitle title="Weight vs Calories" />
              <WeightVsIntakeScatter data={scatterCalories} yKey="calories" yLabel="Calories" color="var(--color-accent)" />
            </Card>

            <Card>
              <SectionTitle title="30-Day Habit Heatmap" />
              <HabitHeatmap logsByDay={habitsByDay} />
            </Card>
          </>
        )}

        {tab === 'Nutrition' && (
          <>
            <Card>
              <SectionTitle title="Macronutrient Breakdown" />
              <MacroPieChart protein={macroTotals.protein} carbs={macroTotals.carbs} fat={macroTotals.fat} />
            </Card>
            <Card>
              <SectionTitle title="Calories Consumed by Day" />
              <CaloriesBarChart data={caloriesByDay} />
            </Card>
            <Card>
              <SectionTitle title="Hydration & Sleep" />
              {dailyLogs.length > 1 ? (
                <IntakeLineChart data={dailyLogs} />
              ) : (
                <p className="text-sm text-(--color-ink-muted) text-center py-10">Log water and sleep on 2+ days to see trends.</p>
              )}
            </Card>
          </>
        )}

        {tab === 'Workout' && (
          <>
            <Card>
              <SectionTitle title="Workout Completion by Day" />
              <WorkoutBarChart data={workoutCompletionByDay} />
            </Card>
            <Card>
              <SectionTitle title="Completion by Muscle Group" />
              <CategoryRadarChart data={radarData} />
            </Card>
          </>
        )}

        {tab === 'Habits' && (
          <>
            <Card>
              <SectionTitle title="30-Day Habit Heatmap" />
              <HabitHeatmap logsByDay={habitsByDay} />
            </Card>
            <Card>
              <SectionTitle title="Habit Completion Summary" />
              <div className="grid grid-cols-2 gap-2.5">
                {(['water', 'protein', 'workout', 'stretching', 'sleep', 'walking'] as const).map((key) => {
                  const count = habitLogs.filter((h) => h[key]).length
                  return <StatPill key={key} label={key[0].toUpperCase() + key.slice(1)} value={`${count} days`} />
                })}
              </div>
            </Card>
          </>
        )}

        {/* Export */}
        <Card>
          <SectionTitle title="Export Report" />
          <div className="grid grid-cols-2 gap-2.5">
            <ExportButton icon={FileText} label="PDF Report" onClick={() => handleExport('pdf')} />
            <ExportButton icon={FileSpreadsheet} label="Excel" onClick={() => handleExport('excel')} />
            <ExportButton icon={FileDown} label="CSV (Weight)" onClick={() => handleExport('csv')} />
            <ExportButton icon={FileJson} label="JSON Backup" onClick={() => handleExport('json')} />
          </div>
        </Card>
      </div>
    </div>
  )
}

function ExportButton({ icon: Icon, label, onClick }: { icon: typeof FileText; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="card flex items-center gap-2 py-3 px-3">
      <Icon size={16} color="var(--color-primary)" />
      <span className="text-xs font-semibold text-(--color-ink)">{label}</span>
    </button>
  )
}
