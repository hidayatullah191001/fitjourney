import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ZAxis, ResponsiveContainer as RCScatter, Tooltip as ScatterTooltip } from 'recharts'

export function CategoryRadarChart({
  data,
}: {
  data: { category: string; value: number }[]
}) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <RadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
        <PolarGrid stroke="var(--color-border)" />
        <PolarAngleAxis dataKey="category" tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <PolarRadiusAxis tick={{ fontSize: 9, fill: 'var(--color-ink-muted)' }} domain={[0, 100]} />
        <Radar dataKey="value" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.35} name="Completion %" />
        <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }} />
      </RadarChart>
    </ResponsiveContainer>
  )
}

export function WeightVsIntakeScatter({
  data,
  yKey,
  yLabel,
  color,
}: {
  data: { weight: number; y: number }[]
  yKey: string
  yLabel: string
  color: string
}) {
  if (data.length === 0) {
    return <p className="text-sm text-(--color-ink-muted) text-center py-10">Not enough data yet — log weight and meals together.</p>
  }
  return (
    <RCScatter width="100%" height={220}>
      <ScatterChart margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis type="number" dataKey="weight" name="Weight (kg)" tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <YAxis type="number" dataKey="y" name={yLabel} tick={{ fontSize: 10, fill: 'var(--color-ink-muted)' }} />
        <ZAxis range={[60, 60]} />
        <ScatterTooltip
          cursor={{ strokeDasharray: '3 3' }}
          contentStyle={{ borderRadius: 12, fontSize: 12, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        />
        <Scatter data={data} fill={color} name={yKey} />
      </ScatterChart>
    </RCScatter>
  )
}
