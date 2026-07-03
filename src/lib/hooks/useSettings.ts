import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { db } from '@/lib/db'
import type { AppSettings } from '@/types'

const DEFAULT_SETTINGS: AppSettings = {
  id: 'settings',
  theme: 'light',
  language: 'id',
  units: 'metric',
  remindersEnabled: false,
  reminderTimes: {
    meals: ['07:00', '12:00', '18:30'],
    workout: '17:00',
    water: '10:00',
    sleep: '22:00',
  },
}

export function useSettings() {
  const settings = useLiveQuery(() => db.settings.get('settings'), []) ?? undefined

  const effective = settings ?? DEFAULT_SETTINGS

  useEffect(() => {
    // Ensure a settings row exists so the app never operates on undefined config.
    db.settings.get('settings').then((s) => {
      if (!s) db.settings.put(DEFAULT_SETTINGS)
    })
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const applyDark = (dark: boolean) => root.classList.toggle('dark', dark)
    if (effective.theme === 'dark') applyDark(true)
    else if (effective.theme === 'light') applyDark(false)
    else {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      applyDark(mq.matches)
      const listener = (e: MediaQueryListEvent) => applyDark(e.matches)
      mq.addEventListener('change', listener)
      return () => mq.removeEventListener('change', listener)
    }
  }, [effective.theme])

  const updateSettings = async (patch: Partial<AppSettings>) => {
    await db.settings.put({ ...effective, ...patch, id: 'settings' })
  }

  return { settings: effective, updateSettings }
}
