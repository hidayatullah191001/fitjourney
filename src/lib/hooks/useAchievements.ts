import { useEffect } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import { ACHIEVEMENTS } from '@/lib/data/content'
import { useToast } from '@/components/shared/Toast'
import { celebrate } from '@/lib/utils/confetti'

export function useAchievements(currentDay: number) {
  const unlocked = useLiveQuery(() => db.achievements.toArray(), []) ?? []
  const workoutLogs = useLiveQuery(() => db.workoutLogs.toArray(), []) ?? []
  const mealLogs = useLiveQuery(() => db.mealLogs.toArray(), []) ?? []
  const dailyLogs = useLiveQuery(() => db.dailyLogs.toArray(), []) ?? []
  const habitLogs = useLiveQuery(() => db.habitLogs.toArray(), []) ?? []
  const { show } = useToast()

  useEffect(() => {
    const unlockedIds = new Set(unlocked.map((u) => u.id))
    const ctx = { workoutLogs, mealLogs, dailyLogs, habitLogs, currentDay }

    for (const achievement of ACHIEVEMENTS) {
      if (!unlockedIds.has(achievement.id) && achievement.check(ctx)) {
        db.achievements.put({ id: achievement.id, unlockedAt: new Date().toISOString() }).then(() => {
          show(`Achievement unlocked: ${achievement.title}`, 'success')
          celebrate()
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workoutLogs.length, mealLogs.length, dailyLogs.length, habitLogs.length, currentDay])

  return {
    unlocked: ACHIEVEMENTS.map((a) => ({ ...a, isUnlocked: unlocked.some((u) => u.id === a.id) })),
  }
}
