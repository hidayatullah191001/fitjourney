import { motion, AnimatePresence } from 'framer-motion'
import { X, PlayCircle, Flame, Beef, Wheat, Droplet, Wallet } from 'lucide-react'
import { openTutorial } from '@/lib/utils/tutorial'
import type { FoodItem } from '@/types'

/** Naively splits a cooking instruction into readable numbered steps. */
function toSteps(text: string): string[] {
  return text
    .split(/(?<=[.!])\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export function MealTutorialModal({ food, onClose }: { food: FoodItem; onClose: () => void }) {
  const steps = toSteps(food.howToCook)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/60 flex items-end sm:items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-(--color-surface) rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-md max-h-[85vh] overflow-y-auto"
        >
          <div className="flex items-start justify-between mb-3">
            <h2 className="text-lg font-extrabold text-(--color-ink) pr-4">{food.name}</h2>
            <button onClick={onClose} className="p-1 -mr-1 text-(--color-ink-muted) shrink-0">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            <NutritionTag icon={Flame} label={`${food.calories} kcal`} color="var(--color-accent)" />
            <NutritionTag icon={Beef} label={`${food.protein}g protein`} color="var(--color-secondary)" />
            <NutritionTag icon={Wheat} label={`${food.carbs}g carbs`} color="var(--color-primary)" />
            <NutritionTag icon={Droplet} label={`${food.fat}g fat`} color="#8B5CF6" />
            <NutritionTag icon={Wallet} label={`Rp ${food.price.toLocaleString('id-ID')}`} color="var(--color-ink-muted)" />
          </div>

          <p className="text-sm font-bold text-(--color-ink) mb-2">How to Make It</p>
          <ol className="flex flex-col gap-2.5 mb-5">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-(--color-primary) text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-sm text-(--color-ink-muted) leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>

          <button
            onClick={() => openTutorial(`how to make ${food.name} recipe`)}
            className="w-full rounded-2xl bg-(--color-secondary) text-white font-semibold py-3 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <PlayCircle size={18} /> Watch Video Tutorial
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function NutritionTag({ icon: Icon, label, color }: { icon: typeof Flame; label: string; color: string }) {
  return (
    <span
      className="text-[11px] font-semibold px-2.5 py-1.5 rounded-full flex items-center gap-1"
      style={{ backgroundColor: `${color}1a`, color }}
    >
      <Icon size={11} /> {label}
    </span>
  )
}
