import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, Wallet } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Card } from '@/components/ui/Card'
import { Chip } from '@/components/ui/Progress'
import { ProgressBar } from '@/components/ui/Progress'
import { db } from '@/lib/db'
import { shoppingListForWeek } from '@/lib/data/foods'
import { useProfile } from '@/lib/hooks/useProfile'

export default function ShoppingPage() {
  const [week, setWeek] = useState(1)
  const { profile } = useProfile()
  const items = shoppingListForWeek(week)
  const checkedItems = useLiveQuery(() => db.shoppingList.where('weekNumber').equals(week).toArray(), [week]) ?? []

  const isChecked = (name: string) => checkedItems.find((c) => c.name === name)?.checked ?? false

  const toggle = async (name: string, price: number) => {
    const existing = checkedItems.find((c) => c.name === name)
    if (existing) {
      await db.shoppingList.update(existing.id!, { checked: !existing.checked })
    } else {
      await db.shoppingList.add({ weekNumber: week, name, estimatedPrice: price, checked: true })
    }
  }

  const totalEstimate = items.reduce((s, i) => s + i.price, 0)
  const weeklyBudget = (profile?.mealBudgetPerDay ?? 0) * 7
  const spentSoFar = items.filter((i) => isChecked(i.name)).reduce((s, i) => s + i.price, 0)
  const remaining = weeklyBudget - spentSoFar
  const isOverBudget = remaining < 0
  const budgetPercent = weeklyBudget > 0 ? (spentSoFar / weeklyBudget) * 100 : 0

  return (
    <div>
      <TopBar title="Shopping List" showBack />

      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
        {[1, 2, 3, 4].map((w) => (
          <Chip key={w} active={w === week} onClick={() => setWeek(w)}>
            Week {w}
          </Chip>
        ))}
      </div>

      <div className="px-4">
        <Card className="mb-4 bg-gradient-to-br from-(--color-secondary) to-emerald-600 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={18} />
            <span className="text-sm font-semibold">Budget Overview</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] opacity-80">Spent So Far</p>
              <p className="font-bold text-sm">Rp {spentSoFar.toLocaleString('id-ID')}</p>
            </div>
            <div>
              <p className="text-[10px] opacity-80">Weekly Budget</p>
              <p className="font-bold text-sm">Rp {weeklyBudget.toLocaleString('id-ID')}</p>
            </div>
            <div>
              <p className="text-[10px] opacity-80">Remaining</p>
              <p className={`font-bold text-sm ${isOverBudget ? 'text-red-200' : ''}`}>
                {isOverBudget ? '-' : ''}Rp {Math.abs(remaining).toLocaleString('id-ID')}
              </p>
            </div>
          </div>
          <ProgressBar percent={budgetPercent} color={isOverBudget ? '#FCA5A5' : 'white'} className="mt-3 bg-white/20" />
          <p className="text-[10px] opacity-70 mt-2">
            List total this week: Rp {totalEstimate.toLocaleString('id-ID')} · check items off as you buy them
          </p>
        </Card>

        <div className="flex flex-col gap-2 pb-6">
          {items.map((item) => {
            const checked = isChecked(item.name)
            return (
              <button key={item.id} onClick={() => toggle(item.name, item.price)} className="text-left">
                <Card className={`flex items-center gap-3 ${checked ? 'opacity-60' : ''}`}>
                  <div
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 ${
                      checked ? 'bg-(--color-secondary) border-(--color-secondary)' : 'border-(--color-border)'
                    }`}
                  >
                    {checked && <Check size={14} color="white" />}
                  </div>
                  <span className={`flex-1 font-medium text-sm text-(--color-ink) ${checked ? 'line-through' : ''}`}>
                    {item.name}
                  </span>
                  <span className="text-xs font-semibold text-(--color-ink-muted)">
                    Rp {item.price.toLocaleString('id-ID')}
                  </span>
                </Card>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
