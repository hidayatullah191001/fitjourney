import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import { todayISO } from '@/lib/utils/date'
import type { DailyLog, HabitLog, MealType } from '@/types'

export function useMealLogs(day?: number) {
  const logs = useLiveQuery(() => (day ? db.mealLogs.where('day').equals(day).toArray() : db.mealLogs.toArray()), [day]) ?? []

  const toggleMeal = async (day: number, type: MealType, foodId: string) => {
    const existing = await db.mealLogs.where({ day, type, foodId }).first()
    if (existing) {
      await db.mealLogs.update(existing.id!, { completed: !existing.completed, completedAt: new Date().toISOString() })
    } else {
      await db.mealLogs.add({ day, type: type as any, foodId, completed: true, completedAt: new Date().toISOString() })
    }
  }

  return { logs, toggleMeal }
}

export function useWorkoutLogs(day?: number) {
  const logs = useLiveQuery(() => (day ? db.workoutLogs.where('day').equals(day).toArray() : db.workoutLogs.toArray()), [day]) ?? []

  const toggleExercise = async (day: number, exerciseId: string) => {
    const existing = await db.workoutLogs.where({ day, exerciseId }).first()
    if (existing) {
      await db.workoutLogs.update(existing.id!, { completed: !existing.completed, completedAt: new Date().toISOString() })
    } else {
      await db.workoutLogs.add({ day, exerciseId, completed: true, completedAt: new Date().toISOString() })
    }
  }

  return { logs, toggleExercise }
}

export function useTodayLog(day: number) {
  const date = todayISO()
  const log = useLiveQuery(() => db.dailyLogs.where('date').equals(date).first(), [date])

  const updateToday = async (patch: Partial<DailyLog>) => {
    const existing = await db.dailyLogs.where('date').equals(date).first()
    if (existing) {
      await db.dailyLogs.update(existing.id!, patch)
    } else {
      await db.dailyLogs.add({
        date,
        day,
        waterMl: 0,
        sleepHours: 0,
        mood: 3,
        energy: 3,
        steps: 0,
        ...patch,
      })
    }
  }

  return { log, updateToday }
}

export function useAllDailyLogs() {
  return useLiveQuery(() => db.dailyLogs.orderBy('date').toArray(), []) ?? []
}

export function useHabitToday(day: number) {
  const date = todayISO()
  const habit = useLiveQuery(() => db.habitLogs.where('date').equals(date).first(), [date])

  const toggleHabit = async (key: keyof Omit<HabitLog, 'id' | 'date' | 'day'>) => {
    const existing = await db.habitLogs.where('date').equals(date).first()
    if (existing) {
      await db.habitLogs.update(existing.id!, { [key]: !existing[key] })
    } else {
      await db.habitLogs.add({
        date,
        day,
        water: false,
        protein: false,
        workout: false,
        stretching: false,
        sleep: false,
        walking: false,
        [key]: true,
      })
    }
  }

  return { habit, toggleHabit }
}

export function useAllHabitLogs() {
  return useLiveQuery(() => db.habitLogs.orderBy('date').toArray(), []) ?? []
}

export function useWeightEntries() {
  const entries = useLiveQuery(() => db.weightEntries.orderBy('date').toArray(), []) ?? []

  const addWeight = async (weightKg: number, date = todayISO()) => {
    const existing = await db.weightEntries.where('date').equals(date).first()
    if (existing) await db.weightEntries.update(existing.id!, { weightKg })
    else await db.weightEntries.add({ date, weightKg })
    // Also keep the profile's current weight in sync for BMI/BMR calculations.
    const profile = await db.profile.get('me')
    if (profile) await db.profile.update('me', { weightKg })
  }

  return { entries, addWeight }
}

export function useMeasurements() {
  const entries = useLiveQuery(() => db.measurements.orderBy('date').toArray(), []) ?? []

  const addMeasurement = async (data: Omit<(typeof entries)[number], 'id' | 'date'>, date = todayISO()) => {
    const existing = await db.measurements.where('date').equals(date).first()
    if (existing) await db.measurements.update(existing.id!, data)
    else await db.measurements.add({ date, ...data })
  }

  return { entries, addMeasurement }
}
