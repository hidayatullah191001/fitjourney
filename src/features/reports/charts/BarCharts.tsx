import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function WorkoutBarChart({ data }: { data: { day: number; completed: number; total: number }[] }) {
  const chartData = data.map((d) => ({ day: `D${d.day}`, pct: d.total ? Math.round((d.completed / d.total) * 100) : 0 }))
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="day" tick={{ fontSize: 9, fill: 'var(--color-ink-muted)' }} interval={2} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} domain={[0, 100]} />
        <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
        <Bar dataKey="pct" fill="var(--color-accent)" radius={[6, 6, 0, 0]} name="Completion %" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function CaloriesBarChart({ data }: { data: { day: number; calories: number }[] }) {
  const chartData = data.map((d) => ({ day: `D${d.day}`, calories: d.calories }))
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="day" tick={{ fontSize: 9, fill: 'var(--color-ink-muted)' }} interval={2} />
        <YAxis tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
        <Bar dataKey="calories" fill="var(--color-primary)" radius={[6, 6, 0, 0]} name="Calories" />
      </BarChart>
    </ResponsiveContainer>
  )
}
