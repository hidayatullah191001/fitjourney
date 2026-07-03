import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db'
import type { UserProfile } from '@/types'
import { dayNumberFromStart } from '@/lib/calc'

export function useProfile() {
  // Dexie resolves get() to `undefined` both while loading AND when no row exists,
  // so we normalize "no row" to `null` to tell the two states apart.
  const result = useLiveQuery(() => db.profile.get('me').then((p) => p ?? null), [])
  const isLoading = result === undefined
  const profile = result ?? undefined

  const saveProfile = async (data: Omit<UserProfile, 'id' | 'createdAt' | 'onboardingComplete'>) => {
    const existing = await db.profile.get('me')
    await db.profile.put({
      ...data,
      id: 'me',
      onboardingComplete: true,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    })
  }

  const currentDay = profile ? dayNumberFromStart(profile.startDate) : 1

  return { profile, saveProfile, currentDay, isLoading }
}
