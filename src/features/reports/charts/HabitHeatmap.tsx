import type { HabitLog } from '@/types'

function habitScore(h?: HabitLog) {
  if (!h) return 0
  return [h.water, h.protein, h.workout, h.stretching, h.sleep, h.walking].filter(Boolean).length
}

function colorForScore(score: number) {
  if (score === 0) return 'var(--color-surface-muted)'
  if (score <= 2) return '#BBF7D0'
  if (score <= 4) return '#4ADE80'
  return 'var(--color-secondary)'
}

export function HabitHeatmap({ logsByDay }: { logsByDay: Map<number, HabitLog> }) {
  return (
    <div>
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
          const score = habitScore(logsByDay.get(day))
          return (
            <div
              key={day}
              className="aspect-square rounded-md flex items-center justify-center text-[9px] font-bold"
              style={{ backgroundColor: colorForScore(score), color: score >= 3 ? 'white' : 'var(--color-ink-muted)' }}
              title={`Day ${day}: ${score}/6 habits`}
            >
              {day}
            </div>
          )
        })}
      </div>
      <div className="flex items-center gap-2 mt-3 text-[10px] text-(--color-ink-muted)">
        <span>Fewer</span>
        {[0, 2, 4, 6].map((s) => (
          <div key={s} className="w-3.5 h-3.5 rounded" style={{ backgroundColor: colorForScore(s) }} />
        ))}
        <span>More habits</span>
      </div>
    </div>
  )
}
