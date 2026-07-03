import { useState } from 'react'
import { Moon, Sun, Monitor, Bell, Globe, Ruler, Download, Upload } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card, SectionTitle } from '@/components/ui/Card'
import { useSettings } from '@/lib/hooks/useSettings'
import { requestNotificationPermission } from '@/lib/hooks/useReminders'
import { exportJSON, exportExcel } from '@/lib/export'
import { useToast } from '@/components/shared/Toast'
import type { Theme, Language, Units } from '@/types'

export default function SettingsPage() {
  const { settings, updateSettings } = useSettings()
  const { show } = useToast()
  const [permissionState, setPermissionState] = useState(typeof Notification !== 'undefined' ? Notification.permission : 'default')

  const toggleReminders = async () => {
    if (!settings.remindersEnabled) {
      const result = await requestNotificationPermission()
      setPermissionState(result as NotificationPermission)
      if (result !== 'granted') {
        show('Enable notifications in your browser settings to use reminders.', 'warning')
        return
      }
    }
    updateSettings({ remindersEnabled: !settings.remindersEnabled })
  }

  return (
    <div>
      <TopBar title="Settings" showBack />
      <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
        <Card>
          <SectionTitle title="Appearance" />
          <div className="grid grid-cols-3 gap-2">
            <ThemeButton icon={Sun} label="Light" active={settings.theme === 'light'} onClick={() => updateSettings({ theme: 'light' as Theme })} />
            <ThemeButton icon={Moon} label="Dark" active={settings.theme === 'dark'} onClick={() => updateSettings({ theme: 'dark' as Theme })} />
            <ThemeButton icon={Monitor} label="System" active={settings.theme === 'system'} onClick={() => updateSettings({ theme: 'system' as Theme })} />
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Reminders"
            action={
              <button
                onClick={toggleReminders}
                className={`w-12 h-7 rounded-full transition-colors relative ${settings.remindersEnabled ? 'bg-(--color-secondary)' : 'bg-(--color-surface-muted)'}`}
              >
                <span
                  className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform"
                  style={{ transform: settings.remindersEnabled ? 'translateX(20px)' : 'translateX(0)' }}
                />
              </button>
            }
          />
          <div className="flex items-center gap-2 text-sm text-(--color-ink-muted)">
            <Bell size={14} />
            <span>Meal, workout, water, and sleep reminders via browser notifications.</span>
          </div>
          {permissionState === 'denied' && (
            <p className="text-xs text-red-500 mt-2">Notifications are blocked. Enable them in your browser's site settings.</p>
          )}
        </Card>

        <Card>
          <SectionTitle title="Language" />
          <div className="grid grid-cols-2 gap-2">
            <LangButton label="Bahasa Indonesia" active={settings.language === 'id'} onClick={() => updateSettings({ language: 'id' as Language })} />
            <LangButton label="English" active={settings.language === 'en'} onClick={() => updateSettings({ language: 'en' as Language })} />
          </div>
          <div className="flex items-center gap-2 text-xs text-(--color-ink-muted) mt-2">
            <Globe size={13} />
            <span>Full translation coming soon — the app currently displays in English.</span>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Units" />
          <div className="grid grid-cols-2 gap-2">
            <LangButton label="Metric (kg/cm)" active={settings.units === 'metric'} onClick={() => updateSettings({ units: 'metric' as Units })} />
            <LangButton label="Imperial (lb/in)" active={settings.units === 'imperial'} onClick={() => updateSettings({ units: 'imperial' as Units })} />
          </div>
          <div className="flex items-center gap-2 text-xs text-(--color-ink-muted) mt-2">
            <Ruler size={13} />
            <span>Imperial conversion applies to new entries going forward.</span>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Backup & Restore" />
          <div className="flex gap-2.5">
            <button onClick={() => exportJSON()} className="flex-1 card flex flex-col items-center gap-1.5 py-3">
              <Download size={16} color="var(--color-primary)" />
              <span className="text-xs font-semibold text-(--color-ink)">Backup JSON</span>
            </button>
            <button onClick={() => exportExcel()} className="flex-1 card flex flex-col items-center gap-1.5 py-3">
              <Upload size={16} color="var(--color-secondary)" />
              <span className="text-xs font-semibold text-(--color-ink)">Export Excel</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}

function ThemeButton({ icon: Icon, label, active, onClick }: { icon: typeof Sun; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border transition-colors ${
        active ? 'border-(--color-primary) bg-blue-50 dark:bg-blue-950/40' : 'border-(--color-border)'
      }`}
    >
      <Icon size={18} color={active ? 'var(--color-primary)' : 'var(--color-ink-muted)'} />
      <span className="text-[11px] font-semibold text-(--color-ink)">{label}</span>
    </button>
  )
}

function LangButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`py-2.5 rounded-2xl border text-sm font-medium transition-colors ${
        active ? 'border-(--color-primary) bg-blue-50 dark:bg-blue-950/40 text-(--color-primary)' : 'border-(--color-border) text-(--color-ink-muted)'
      }`}
    >
      {label}
    </button>
  )
}
