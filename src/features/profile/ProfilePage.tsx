import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Settings as SettingsIcon,
  Trophy,
  RotateCcw,
  Download,
  Upload,
  ChevronRight,
  Ruler,
  Camera,
} from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useProfile } from '@/lib/hooks/useProfile'
import { useAchievements } from '@/lib/hooks/useAchievements'
import { resetAllData, importAllData } from '@/lib/db'
import { exportJSON } from '@/lib/export'
import { calcBMI, bmiCategory, progressPercent } from '@/lib/calc'
import { useToast } from '@/components/shared/Toast'

export default function ProfilePage() {
  const { profile, currentDay } = useProfile()
  const { unlocked } = useAchievements(currentDay)
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { show } = useToast()
  const navigate = useNavigate()

  if (!profile) return null

  const bmi = calcBMI(profile.weightKg, profile.heightCm)
  const category = bmiCategory(bmi)
  const unlockedCount = unlocked.filter((a) => a.isUnlocked).length

  const handleReset = async () => {
    await resetAllData()
    setShowResetConfirm(false)
    navigate('/onboarding', { replace: true })
  }

  const handleImport = async (file: File) => {
    try {
      const text = await file.text()
      const data = JSON.parse(text)
      await importAllData(data)
      show('Data restored successfully!', 'success')
    } catch {
      show('Import failed — invalid backup file.', 'warning')
    }
  }

  return (
    <div>
      <TopBar
        title="Profile"
        action={
          <Link to="/settings" className="p-1 text-(--color-ink)">
            <SettingsIcon size={20} />
          </Link>
        }
      />

      <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
        <Card className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-(--color-primary) flex items-center justify-center text-white font-extrabold text-2xl shrink-0">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-extrabold text-lg text-(--color-ink) truncate">{profile.name}</p>
            <p className="text-xs text-(--color-ink-muted)">
              Day {currentDay}/30 · {progressPercent(currentDay)}% complete
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-2.5">
          <MiniStat label="Weight" value={`${profile.weightKg} kg`} />
          <MiniStat label="BMI" value={`${bmi}`} sub={category.label} color={category.color} />
          <MiniStat label="Badges" value={`${unlockedCount}/${unlocked.length}`} />
        </div>

        <Link to="/achievements">
          <Card className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center shrink-0">
              <Trophy size={20} color="var(--color-accent)" />
            </div>
            <span className="flex-1 font-semibold text-(--color-ink)">Achievements</span>
            <ChevronRight size={18} className="text-(--color-ink-muted)" />
          </Card>
        </Link>

        <Link to="/progress-photos">
          <Card className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-100 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
              <Camera size={20} color="var(--color-primary)" />
            </div>
            <span className="flex-1 font-semibold text-(--color-ink)">Body Progress Photos</span>
            <ChevronRight size={18} className="text-(--color-ink-muted)" />
          </Card>
        </Link>

        <Link to="/tracker">
          <Card className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center shrink-0">
              <Ruler size={20} color="var(--color-secondary)" />
            </div>
            <span className="flex-1 font-semibold text-(--color-ink)">Body Measurements</span>
            <ChevronRight size={18} className="text-(--color-ink-muted)" />
          </Card>
        </Link>

        <Card>
          <p className="text-sm font-bold text-(--color-ink) mb-3">Data Management</p>
          <div className="flex flex-col gap-2.5">
            <Button variant="ghost" size="md" onClick={() => exportJSON()} className="justify-start">
              <Download size={16} /> Export JSON Backup
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleImport(file)
                e.target.value = ''
              }}
            />
            <Button variant="ghost" size="md" onClick={() => fileInputRef.current?.click()} className="justify-start">
              <Upload size={16} /> Import / Restore Backup
            </Button>
            <Button variant="outline" size="md" onClick={() => setShowResetConfirm(true)} className="justify-start text-red-500 border-red-200">
              <RotateCcw size={16} /> Reset All Progress
            </Button>
          </div>
        </Card>
      </div>

      {showResetConfirm && (
        <div className="fixed inset-0 z-[150] bg-black/50 flex items-center justify-center px-6" onClick={() => setShowResetConfirm(false)}>
          <div className="glass rounded-3xl p-6 w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
            <p className="font-bold text-(--color-ink) mb-2">Reset all progress?</p>
            <p className="text-sm text-(--color-ink-muted) mb-5">
              This will permanently delete your profile, logs, photos, and achievements. This can't be undone.
            </p>
            <div className="flex gap-2.5">
              <Button variant="ghost" className="flex-1" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </Button>
              <Button variant="primary" className="flex-1 bg-red-500 shadow-red-500/20" onClick={handleReset}>
                Reset
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MiniStat({ label, value, sub, color }: { label: string; value: string; sub?: string; color?: string }) {
  return (
    <div className="card py-3 flex flex-col items-center text-center">
      <span className="text-[10px] font-medium text-(--color-ink-muted)">{label}</span>
      <span className="font-extrabold text-sm mt-0.5" style={{ color: color ?? 'var(--color-ink)' }}>
        {value}
      </span>
      {sub && <span className="text-[9px] text-(--color-ink-muted)">{sub}</span>}
    </div>
  )
}
