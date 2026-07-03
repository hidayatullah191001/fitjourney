import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Timer,
  Dumbbell,
  Footprints,
  Flame,
  Wind,
  MoveVertical,
  MoveHorizontal,
  Triangle,
  Diamond,
  Hand,
  ArrowDown,
  ArrowUp,
  ArrowUpFromLine,
  PersonStanding,
  Waves,
  Square,
  ChevronsDown,
  ChevronsUp,
  Zap,
  TrendingUp,
  Activity,
  Sparkles,
  Compass,
  Anchor,
  RefreshCw,
  RotateCcw,
  Repeat,
  HeartPulse,
  Shuffle,
  Target,
  Navigation,
  Star,
  PlayCircle,
} from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Progress'
import { ProgressBar } from '@/components/ui/Progress'
import { RestTimerModal } from '@/components/shared/RestTimer'
import { useProfile } from '@/lib/hooks/useProfile'
import { useWorkoutLogs } from '@/lib/hooks/useLogs'
import { workoutForDay, exerciseById } from '@/lib/data/exercises'
import { celebrate } from '@/lib/utils/confetti'
import { openTutorial } from '@/lib/utils/tutorial'
import { useToast } from '@/components/shared/Toast'

const ICONS: Record<string, typeof Dumbbell> = {
  dumbbell: Dumbbell,
  footprints: Footprints,
  flame: Flame,
  wind: Wind,
  'move-vertical': MoveVertical,
  'move-horizontal': MoveHorizontal,
  triangle: Triangle,
  diamond: Diamond,
  hand: Hand,
  'arrow-down': ArrowDown,
  'arrow-up': ArrowUp,
  'arrow-up-from-line': ArrowUpFromLine,
  'person-standing': PersonStanding,
  waves: Waves,
  square: Square,
  'chevrons-down': ChevronsDown,
  'chevrons-up': ChevronsUp,
  zap: Zap,
  'trending-up': TrendingUp,
  activity: Activity,
  sparkles: Sparkles,
  compass: Compass,
  anchor: Anchor,
  'refresh-cw': RefreshCw,
  'rotate-ccw': RotateCcw,
  repeat: Repeat,
  'heart-pulse': HeartPulse,
  shuffle: Shuffle,
  target: Target,
  navigation: Navigation,
  star: Star,
  timer: Timer,
}

export default function WorkoutPage() {
  const { currentDay } = useProfile()
  const [day, setDay] = useState(currentDay)
  const { logs, toggleExercise } = useWorkoutLogs(day)
  const [restTimer, setRestTimer] = useState<{ seconds: number; label: string } | null>(null)
  const { show } = useToast()

  const workout = workoutForDay(day)
  const exercises = workout.exerciseIds.map((id) => exerciseById(id)).filter(Boolean) as NonNullable<ReturnType<typeof exerciseById>>[]
  const doneCount = logs.filter((l) => l.completed).length

  const handleComplete = async (exerciseId: string, wasCompleted: boolean, restSeconds: number, name: string) => {
    await toggleExercise(day, exerciseId)
    if (!wasCompleted) {
      show(`${name} completed!`, 'success')
      if (doneCount + 1 === exercises.length) celebrate()
      else if (restSeconds > 0) setRestTimer({ seconds: restSeconds, label: 'Rest before next set' })
    }
  }

  return (
    <div>
      <TopBar title="Workout" />

      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
          <Chip key={d} active={d === day} onClick={() => setDay(d)}>
            Day {d}
          </Chip>
        ))}
      </div>

      <div className="px-4">
        <Card className="mb-4 bg-gradient-to-br from-(--color-accent) to-orange-600 text-white">
          <p className="text-xs opacity-80 font-medium">{workout.category === 'stretching' && day % 7 === 0 ? 'ACTIVE RECOVERY' : 'TODAY\'S FOCUS'}</p>
          <p className="text-xl font-extrabold mb-2">{workout.title}</p>
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">{doneCount}/{exercises.length} exercises done</span>
            <span className="text-sm font-bold">{exercises.length ? Math.round((doneCount / exercises.length) * 100) : 0}%</span>
          </div>
          <ProgressBar percent={exercises.length ? (doneCount / exercises.length) * 100 : 0} color="white" className="mt-2 bg-white/20" />
        </Card>

        <div className="flex flex-col gap-3 pb-6">
          {exercises.map((ex, idx) => {
            const isDone = logs.some((l) => l.exerciseId === ex.id && l.completed)
            const Icon = ICONS[ex.icon] ?? Dumbbell
            return (
              <motion.div key={ex.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
                <Card className={isDone ? 'opacity-70' : ''}>
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => openTutorial(`${ex.name} exercise tutorial proper form`)}
                      className="w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
                      aria-label={`Watch tutorial for ${ex.name}`}
                    >
                      <Icon size={26} color="var(--color-accent)" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`font-bold text-(--color-ink) ${isDone ? 'line-through' : ''}`}>{ex.name}</p>
                      <p className="text-xs text-(--color-ink-muted) mt-0.5">{ex.targetMuscle}</p>
                      <p className="text-xs text-(--color-ink-muted) mt-1 leading-relaxed">{ex.description}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-(--color-ink) flex-wrap">
                        <span>{ex.sets} sets</span>
                        <span>×</span>
                        <span>{ex.reps}</span>
                        {ex.restSeconds > 0 && (
                          <button
                            onClick={() => setRestTimer({ seconds: ex.restSeconds, label: `${ex.name} rest` })}
                            className="flex items-center gap-1 text-(--color-primary)"
                          >
                            <Timer size={13} /> {ex.restSeconds}s
                          </button>
                        )}
                        <button
                          onClick={() => openTutorial(`${ex.name} exercise tutorial proper form`)}
                          className="flex items-center gap-1 text-(--color-secondary)"
                        >
                          <PlayCircle size={13} /> Tutorial
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => handleComplete(ex.id, isDone, ex.restSeconds, ex.name)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isDone ? 'bg-(--color-secondary) border-(--color-secondary)' : 'border-(--color-border)'
                      }`}
                    >
                      {isDone && <Check size={16} color="white" />}
                    </button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {restTimer && (
        <RestTimerModal seconds={restTimer.seconds} label={restTimer.label} onClose={() => setRestTimer(null)} />
      )}
    </div>
  )
}
