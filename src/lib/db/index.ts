import Dexie, { type Table } from 'dexie'
import type {
  UserProfile,
  AppSettings,
  MealLog,
  WorkoutLog,
  WeightEntry,
  MeasurementEntry,
  DailyLog,
  ProgressPhoto,
  HabitLog,
  UnlockedAchievement,
  ShoppingItem,
} from '@/types'

export class FitJourneyDB extends Dexie {
  profile!: Table<UserProfile, string>
  settings!: Table<AppSettings, string>
  mealLogs!: Table<MealLog, number>
  workoutLogs!: Table<WorkoutLog, number>
  weightEntries!: Table<WeightEntry, number>
  measurements!: Table<MeasurementEntry, number>
  dailyLogs!: Table<DailyLog, number>
  progressPhotos!: Table<ProgressPhoto, number>
  habitLogs!: Table<HabitLog, number>
  achievements!: Table<UnlockedAchievement, string>
  shoppingList!: Table<ShoppingItem, number>

  constructor() {
    super('fitjourney-db')
    this.version(1).stores({
      profile: 'id',
      settings: 'id',
      mealLogs: '++id, day, type, foodId, [day+type+foodId]',
      workoutLogs: '++id, day, exerciseId, [day+exerciseId]',
      weightEntries: '++id, date',
      measurements: '++id, date',
      dailyLogs: '++id, &date, day',
      progressPhotos: '++id, date, day, angle',
      habitLogs: '++id, &date, day',
      achievements: 'id',
      shoppingList: '++id, weekNumber',
    })
  }
}

export const db = new FitJourneyDB()

/** Wipes all user data but keeps the schema — used by "Reset Progress". */
export async function resetAllData() {
  const tables = [
    db.profile,
    db.settings,
    db.mealLogs,
    db.workoutLogs,
    db.weightEntries,
    db.measurements,
    db.dailyLogs,
    db.progressPhotos,
    db.habitLogs,
    db.achievements,
    db.shoppingList,
  ]
  await db.transaction('rw', tables, async () => {
    await Promise.all(tables.map((t) => t.clear()))
  })
}

/** Exports all tables (except binary photo blobs, summarized separately) as a JSON-serializable object. */
export async function exportAllData() {
  const [
    profile,
    settings,
    mealLogs,
    workoutLogs,
    weightEntries,
    measurements,
    dailyLogs,
    habitLogs,
    achievements,
    shoppingList,
  ] = await Promise.all([
    db.profile.toArray(),
    db.settings.toArray(),
    db.mealLogs.toArray(),
    db.workoutLogs.toArray(),
    db.weightEntries.toArray(),
    db.measurements.toArray(),
    db.dailyLogs.toArray(),
    db.habitLogs.toArray(),
    db.achievements.toArray(),
    db.shoppingList.toArray(),
  ])

  return {
    exportedAt: new Date().toISOString(),
    version: 1,
    profile,
    settings,
    mealLogs,
    workoutLogs,
    weightEntries,
    measurements,
    dailyLogs,
    habitLogs,
    achievements,
    shoppingList,
  }
}

export async function importAllData(data: Record<string, unknown[]>) {
  const tables: Record<string, Table<any, any>> = {
    profile: db.profile,
    settings: db.settings,
    mealLogs: db.mealLogs,
    workoutLogs: db.workoutLogs,
    weightEntries: db.weightEntries,
    measurements: db.measurements,
    dailyLogs: db.dailyLogs,
    habitLogs: db.habitLogs,
    achievements: db.achievements,
    shoppingList: db.shoppingList,
  }
  await db.transaction('rw', Object.values(tables), async () => {
    for (const key of Object.keys(tables)) {
      if (Array.isArray(data[key])) {
        await tables[key].clear()
        await tables[key].bulkAdd(data[key] as any[])
      }
    }
  })
}
