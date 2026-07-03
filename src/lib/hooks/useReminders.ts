import { useEffect } from 'react'
import type { AppSettings } from '@/types'

function scheduleAt(time: string, callback: () => void): ReturnType<typeof setTimeout> {
  const [h, m] = time.split(':').map(Number)
  const now = new Date()
  const target = new Date()
  target.setHours(h, m, 0, 0)
  if (target <= now) target.setDate(target.getDate() + 1)
  const ms = target.getTime() - now.getTime()
  return setTimeout(callback, ms)
}

function notify(title: string, body: string) {
  if (Notification.permission === 'granted') {
    new Notification(title, { body, icon: '/icons/icon-192.png', tag: title })
  }
}

/** Schedules today's remaining reminder notifications. Re-runs when settings change. */
export function useReminders(settings: AppSettings) {
  useEffect(() => {
    if (!settings.remindersEnabled) return
    if (typeof Notification === 'undefined') return
    if (Notification.permission !== 'granted') return

    const timers: ReturnType<typeof setTimeout>[] = []

    settings.reminderTimes.meals.forEach((time, i) => {
      const labels = ['Breakfast', 'Lunch', 'Dinner']
      timers.push(scheduleAt(time, () => notify('Meal time 🍽️', `Time for ${labels[i] ?? 'your meal'}! Log it in FitJourney.`)))
    })
    timers.push(scheduleAt(settings.reminderTimes.workout, () => notify('Workout time 💪', "Today's session is ready — let's go!")))
    timers.push(scheduleAt(settings.reminderTimes.water, () => notify('Stay hydrated 💧', "Don't forget to drink water and log it.")))
    timers.push(scheduleAt(settings.reminderTimes.sleep, () => notify('Wind down 🌙', 'Time to prepare for sleep — consistency matters.')))

    return () => timers.forEach(clearTimeout)
  }, [settings])
}

export async function requestNotificationPermission() {
  if (typeof Notification === 'undefined') return 'unsupported'
  return Notification.requestPermission()
}
