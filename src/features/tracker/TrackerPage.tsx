import { useState } from 'react'
import { Droplets, Moon, Smile, Zap, Ruler, Plus } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card, SectionTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useProfile } from '@/lib/hooks/useProfile'
import { useTodayLog, useWeightEntries, useMeasurements, useHabitToday } from '@/lib/hooks/useLogs'
import { useToast } from '@/components/shared/Toast'

const HABITS: { key: 'water' | 'protein' | 'workout' | 'stretching' | 'sleep' | 'walking'; label: string; emoji: string }[] = [
  { key: 'water', label: 'Drink Water', emoji: '💧' },
  { key: 'protein', label: 'Hit Protein', emoji: '🍗' },
  { key: 'workout', label: 'Workout', emoji: '🏋️' },
  { key: 'stretching', label: 'Stretching', emoji: '🧘' },
  { key: 'sleep', label: '7+ Hours Sleep', emoji: '😴' },
  { key: 'walking', label: 'Walking', emoji: '🚶' },
]

export default function TrackerPage() {
  const { profile, currentDay } = useProfile()
  const { log, updateToday } = useTodayLog(currentDay)
  const { entries: weightEntries, addWeight } = useWeightEntries()
  const { entries: measurements, addMeasurement } = useMeasurements()
  const { habit, toggleHabit } = useHabitToday(currentDay)
  const { show } = useToast()

  const [weightInput, setWeightInput] = useState(profile?.weightKg?.toString() ?? '')
  const [showMeasureForm, setShowMeasureForm] = useState(false)
  const [measureForm, setMeasureForm] = useState({ chestCm: '', waistCm: '', armCm: '', thighCm: '', bodyFatPct: '' })

  if (!profile) return null

  const submitWeight = async () => {
    const w = parseFloat(weightInput)
    if (!w || w < 30 || w > 300) return
    await addWeight(w)
    show('Weight logged!', 'success')
  }

  const submitMeasurements = async () => {
    await addMeasurement({
      chestCm: measureForm.chestCm ? Number(measureForm.chestCm) : undefined,
      waistCm: measureForm.waistCm ? Number(measureForm.waistCm) : undefined,
      armCm: measureForm.armCm ? Number(measureForm.armCm) : undefined,
      thighCm: measureForm.thighCm ? Number(measureForm.thighCm) : undefined,
      bodyFatPct: measureForm.bodyFatPct ? Number(measureForm.bodyFatPct) : undefined,
    })
    show('Measurements saved!', 'success')
    setShowMeasureForm(false)
  }

  const latestMeasurement = measurements[measurements.length - 1]

  return (
    <div>
      <TopBar title="Tracker" />
      <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
        {/* Weight */}
        <Card>
          <SectionTitle title="Weight" />
          <div className="flex gap-2">
            <input
              type="number"
              step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="flex-1 rounded-2xl border border-(--color-border) bg-(--color-surface) px-4 py-2.5 text-(--color-ink) outline-none focus:border-(--color-primary)"
              placeholder="kg"
            />
            <Button onClick={submitWeight}>Log</Button>
          </div>
          <p className="text-xs text-(--color-ink-muted) mt-2">
            {weightEntries.length} entries logged · Latest: {weightEntries.at(-1)?.weightKg ?? profile.weightKg} kg
          </p>
        </Card>

        {/* Water / Sleep / Mood / Energy */}
        <Card>
          <SectionTitle title="Today's Wellness" />
          <div className="grid grid-cols-2 gap-3">
            <MetricStepper
              icon={<Droplets size={16} color="var(--color-primary)" />}
              label="Water (ml)"
              value={log?.waterMl ?? 0}
              step={250}
              onChange={(v) => updateToday({ waterMl: v })}
            />
            <MetricStepper
              icon={<Moon size={16} color="#8B5CF6" />}
              label="Sleep (hrs)"
              value={log?.sleepHours ?? 0}
              step={0.5}
              onChange={(v) => updateToday({ sleepHours: v })}
            />
            <RatingRow
              icon={<Smile size={16} color="var(--color-accent)" />}
              label="Mood"
              value={log?.mood ?? 3}
              onChange={(v) => updateToday({ mood: v })}
            />
            <RatingRow
              icon={<Zap size={16} color="var(--color-secondary)" />}
              label="Energy"
              value={log?.energy ?? 3}
              onChange={(v) => updateToday({ energy: v })}
            />
          </div>
        </Card>

        {/* Habits */}
        <Card>
          <SectionTitle title="Daily Habits" />
          <div className="grid grid-cols-3 gap-2">
            {HABITS.map((h) => {
              const active = habit?.[h.key] ?? false
              return (
                <button
                  key={h.key}
                  onClick={() => toggleHabit(h.key)}
                  className={`flex flex-col items-center gap-1 py-3 rounded-2xl border transition-colors ${
                    active ? 'border-(--color-secondary) bg-emerald-50 dark:bg-emerald-950/30' : 'border-(--color-border)'
                  }`}
                >
                  <span className="text-lg">{h.emoji}</span>
                  <span className="text-[10px] font-semibold text-(--color-ink) text-center leading-tight">{h.label}</span>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Measurements */}
        <Card>
          <SectionTitle
            title="Body Measurements"
            action={
              <button onClick={() => setShowMeasureForm((s) => !s)} className="text-(--color-primary)">
                <Plus size={18} />
              </button>
            }
          />
          {latestMeasurement && !showMeasureForm && (
            <div className="grid grid-cols-2 gap-2 text-sm">
              <MeasureStat label="Chest" value={latestMeasurement.chestCm} unit="cm" />
              <MeasureStat label="Waist" value={latestMeasurement.waistCm} unit="cm" />
              <MeasureStat label="Arm" value={latestMeasurement.armCm} unit="cm" />
              <MeasureStat label="Thigh" value={latestMeasurement.thighCm} unit="cm" />
              <MeasureStat label="Body Fat" value={latestMeasurement.bodyFatPct} unit="%" />
            </div>
          )}
          {!latestMeasurement && !showMeasureForm && (
            <p className="text-sm text-(--color-ink-muted) flex items-center gap-1.5">
              <Ruler size={14} /> No measurements yet. Tap + to add.
            </p>
          )}
          {showMeasureForm && (
            <div className="flex flex-col gap-2.5">
              {(['chestCm', 'waistCm', 'armCm', 'thighCm', 'bodyFatPct'] as const).map((key) => (
                <div key={key} className="flex items-center gap-2">
                  <label className="text-xs font-medium text-(--color-ink-muted) w-24 shrink-0">
                    {key === 'chestCm' ? 'Chest (cm)' : key === 'waistCm' ? 'Waist (cm)' : key === 'armCm' ? 'Arm (cm)' : key === 'thighCm' ? 'Thigh (cm)' : 'Body Fat (%)'}
                  </label>
                  <input
                    type="number"
                    value={measureForm[key]}
                    onChange={(e) => setMeasureForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="flex-1 rounded-xl border border-(--color-border) bg-(--color-surface) px-3 py-1.5 text-sm text-(--color-ink) outline-none focus:border-(--color-primary)"
                  />
                </div>
              ))}
              <Button size="sm" onClick={submitMeasurements}>
                Save Measurements
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

function MetricStepper({
  icon,
  label,
  value,
  step,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  value: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <div className="card p-3">
      <div className="flex items-center gap-1.5 mb-2">
        {icon}
        <span className="text-[11px] font-semibold text-(--color-ink-muted)">{label}</span>
      </div>
      <div className="flex items-center justify-between">
        <button onClick={() => onChange(Math.max(0, value - step))} className="w-7 h-7 rounded-full bg-(--color-surface-muted) text-(--color-ink) font-bold">
          −
        </button>
        <span className="font-bold text-(--color-ink)">{value}</span>
        <button onClick={() => onChange(value + step)} className="w-7 h-7 rounded-full bg-(--color-surface-muted) text-(--color-ink) font-bold">
          +
        </button>
      </div>
    </div>
  )
}

function RatingRow({ icon, label, value, onChange }: { icon: React.ReactNode; label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="card p-3">
      <div className="flex items-center gap-1.5 mb-2">
        {icon}
        <span className="text-[11px] font-semibold text-(--color-ink-muted)">{label}</span>
      </div>
      <div className="flex gap-1 justify-between">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center transition-colors ${
              n <= value ? 'bg-(--color-accent) text-white' : 'bg-(--color-surface-muted) text-(--color-ink-muted)'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}

function MeasureStat({ label, value, unit }: { label: string; value?: number; unit: string }) {
  return (
    <div className="bg-(--color-surface-muted) rounded-xl px-3 py-2">
      <p className="text-[10px] text-(--color-ink-muted) font-medium">{label}</p>
      <p className="font-bold text-(--color-ink)">{value ? `${value} ${unit}` : '—'}</p>
    </div>
  )
}
