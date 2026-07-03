import { Trophy, Dumbbell, Drumstick, Droplets, Flame, CalendarCheck, Lock } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card } from '@/components/ui/Card'
import { useProfile } from '@/lib/hooks/useProfile'
import { useAchievements } from '@/lib/hooks/useAchievements'

const ICONS: Record<string, typeof Trophy> = {
  dumbbell: Dumbbell,
  drumstick: Drumstick,
  droplets: Droplets,
  flame: Flame,
  'calendar-check': CalendarCheck,
  trophy: Trophy,
}

export default function AchievementsPage() {
  const { currentDay } = useProfile()
  const { unlocked } = useAchievements(currentDay)
  const unlockedCount = unlocked.filter((a) => a.isUnlocked).length

  return (
    <div>
      <TopBar title="Achievements" showBack />
      <div className="px-4 pt-2 pb-6">
        <Card className="mb-4 bg-gradient-to-br from-(--color-accent) to-orange-600 text-white text-center py-6">
          <Trophy size={32} className="mx-auto mb-2" />
          <p className="text-2xl font-extrabold">
            {unlockedCount} / {unlocked.length}
          </p>
          <p className="text-sm opacity-90">Badges Unlocked</p>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          {unlocked.map((a) => {
            const Icon = ICONS[a.icon] ?? Trophy
            return (
              <Card key={a.id} className={`flex flex-col items-center text-center py-5 ${!a.isUnlocked ? 'opacity-50' : ''}`}>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-2"
                  style={{ backgroundColor: a.isUnlocked ? 'var(--color-accent)' : 'var(--color-surface-muted)' }}
                >
                  {a.isUnlocked ? <Icon size={26} color="white" /> : <Lock size={22} color="var(--color-ink-muted)" />}
                </div>
                <p className="text-sm font-bold text-(--color-ink)">{a.title}</p>
                <p className="text-[11px] text-(--color-ink-muted) mt-0.5 leading-tight">{a.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
