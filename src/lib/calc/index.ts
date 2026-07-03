import type { ActivityLevel, Gender, Goal } from '@/types'

export function calcBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100
  return Number((weightKg / (heightM * heightM)).toFixed(1))
}

export function bmiCategory(bmi: number): { label: string; color: string } {
  if (bmi < 18.5) return { label: 'Underweight', color: '#F97316' }
  if (bmi < 25) return { label: 'Normal', color: '#10B981' }
  if (bmi < 30) return { label: 'Overweight', color: '#F97316' }
  return { label: 'Obese', color: '#EF4444' }
}

/** Mifflin-St Jeor equation */
export function calcBMR(weightKg: number, heightCm: number, age: number, gender: Gender): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age
  return Math.round(gender === 'male' ? base + 5 : base - 161)
}

const ACTIVITY_MULTIPLIER: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
}

export function calcTDEE(bmr: number, activityLevel: ActivityLevel): number {
  return Math.round(bmr * ACTIVITY_MULTIPLIER[activityLevel])
}

/** Adjusts TDEE based on the user's goal to produce a daily calorie target. */
export function calcCalorieTarget(tdee: number, goal: Goal): number {
  switch (goal) {
    case 'lose_fat':
      return Math.round(tdee - tdee * 0.2) // ~20% deficit
    case 'build_muscle':
      return Math.round(tdee + tdee * 0.12) // ~12% surplus
    case 'recomposition':
      return Math.round(tdee - tdee * 0.05)
    case 'improve_posture':
    default:
      return Math.round(tdee)
  }
}

/** Protein target in grams: ~1.8-2.2g per kg bodyweight depending on goal. */
export function calcProteinTarget(weightKg: number, goal: Goal): number {
  const factor = goal === 'build_muscle' ? 2.2 : goal === 'lose_fat' ? 2.0 : 1.8
  return Math.round(weightKg * factor)
}

/** Water target in ml: ~35ml per kg bodyweight, +500ml on workout days. */
export function calcWaterTarget(weightKg: number, isWorkoutDay: boolean): number {
  const base = weightKg * 35
  return Math.round((isWorkoutDay ? base + 500 : base) / 50) * 50
}

export function calcMacros(calorieTarget: number, proteinG: number) {
  const proteinCal = proteinG * 4
  const remaining = Math.max(calorieTarget - proteinCal, 0)
  const fatCal = remaining * 0.35
  const carbCal = remaining * 0.65
  return {
    protein: proteinG,
    fat: Math.round(fatCal / 9),
    carbs: Math.round(carbCal / 4),
  }
}

export function progressPercent(currentDay: number, totalDays = 30): number {
  return Math.min(100, Math.round((currentDay / totalDays) * 100))
}

export function dayNumberFromStart(startDateISO: string): number {
  const start = new Date(startDateISO)
  start.setHours(0, 0, 0, 0)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diffDays = Math.floor((today.getTime() - start.getTime()) / 86400000)
  return Math.min(30, Math.max(1, diffDays + 1))
}
