export type Gender = 'male' | 'female'
export type Goal = 'lose_fat' | 'build_muscle' | 'improve_posture' | 'recomposition'
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active'
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'
export type WorkoutCategory = 'upper_body' | 'lower_body' | 'full_body' | 'stretching' | 'posture'
export type Theme = 'light' | 'dark' | 'system'
export type Language = 'id' | 'en'
export type Units = 'metric' | 'imperial'

export interface UserProfile {
  id: 'me'
  name: string
  age: number
  gender: Gender
  heightCm: number
  weightKg: number
  targetWeightKg: number
  mealBudgetPerDay: number
  workoutDaysPerWeek: number
  workHoursPerDay: number
  goal: Goal
  activityLevel: ActivityLevel
  startDate: string // ISO date, day 1 of the program
  onboardingComplete: boolean
  createdAt: string
}

export interface AppSettings {
  id: 'settings'
  theme: Theme
  language: Language
  units: Units
  remindersEnabled: boolean
  reminderTimes: {
    meals: string[] // "07:00" etc
    workout: string
    water: string
    sleep: string
  }
}

export interface FoodItem {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  price: number
  howToCook: string
}

export interface MealSlot {
  day: number // 1-30
  type: MealType
  food: FoodItem
}

export interface MealLog {
  id?: number
  day: number
  type: MealType
  foodId: string
  completed: boolean
  completedAt?: string
}

export interface Exercise {
  id: string
  name: string
  category: WorkoutCategory
  targetMuscle: string
  sets: number
  reps: string
  restSeconds: number
  description: string
  icon: string // lucide icon name used as GIF/animation placeholder
}

export interface WorkoutDay {
  day: number
  category: WorkoutCategory
  title: string
  exerciseIds: string[]
}

export interface WorkoutLog {
  id?: number
  day: number
  exerciseId: string
  completed: boolean
  completedAt?: string
}

export interface WeightEntry {
  id?: number
  date: string
  weightKg: number
}

export interface MeasurementEntry {
  id?: number
  date: string
  chestCm?: number
  waistCm?: number
  armCm?: number
  thighCm?: number
  bodyFatPct?: number
}

export interface DailyLog {
  id?: number
  date: string // ISO yyyy-mm-dd, unique per day
  day: number
  waterMl: number
  sleepHours: number
  mood: number // 1-5
  energy: number // 1-5
  steps: number
}

export interface ProgressPhoto {
  id?: number
  date: string
  day: number
  angle: 'front' | 'side' | 'back'
  blob: Blob
}

export interface HabitLog {
  id?: number
  date: string
  day: number
  water: boolean
  protein: boolean
  workout: boolean
  stretching: boolean
  sleep: boolean
  walking: boolean
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  check: (ctx: AchievementContext) => boolean
}

export interface AchievementContext {
  workoutLogs: WorkoutLog[]
  mealLogs: MealLog[]
  dailyLogs: DailyLog[]
  habitLogs: HabitLog[]
  currentDay: number
}

export interface UnlockedAchievement {
  id: string
  unlockedAt: string
}

export interface ShoppingItem {
  id?: number
  weekNumber: number
  name: string
  estimatedPrice: number
  checked: boolean
}
