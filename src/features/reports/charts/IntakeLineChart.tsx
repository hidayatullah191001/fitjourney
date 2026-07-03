import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { DailyLog } from '@/types'

export function IntakeLineChart({ data }: { data: DailyLog[] }) {
  const chartData = data.map((d) => ({ date: d.date.slice(5), water: Math.round(d.waterMl / 100) / 10, sleep: d.sleepHours }))
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="water" stroke="var(--color-primary)" strokeWidth={2} dot={{ r: 2 }} name="Water (L)" />
        <Line type="monotone" dataKey="sleep" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 2 }} name="Sleep (hrs)" />
      </LineChart>
    </ResponsiveContainer>
  )
}
