import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['var(--color-secondary)', 'var(--color-primary)', '#8B5CF6']

export function MacroPieChart({ protein, carbs, fat }: { protein: number; carbs: number; fat: number }) {
  const data = [
    { name: 'Protein', value: protein },
    { name: 'Carbs', value: carbs },
    { name: 'Fat', value: fat },
  ]
  const total = protein + carbs + fat

  if (total === 0) {
    return <p className="text-sm text-(--color-ink-muted) text-center py-10">No meals logged yet this period.</p>
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(v) => `${v}g`}
          contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
