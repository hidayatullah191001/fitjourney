import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { WeightEntry } from '@/types'

export function WeightLineChart({ data }: { data: WeightEntry[] }) {
  const chartData = data.map((d) => ({ date: d.date.slice(5), weight: d.weightKg }))
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} domain={['dataMin - 2', 'dataMax + 2']} />
        <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
        <Line type="monotone" dataKey="weight" stroke="var(--color-primary)" strokeWidth={2.5} dot={{ r: 3 }} name="Weight (kg)" />
      </LineChart>
    </ResponsiveContainer>
  )
}
