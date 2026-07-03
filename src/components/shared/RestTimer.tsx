import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Pause, Play, RotateCcw } from 'lucide-react'

export function RestTimerModal({
  seconds,
  onClose,
  label = 'Rest',
}: {
  seconds: number
  onClose: () => void
  label?: string
}) {
  const [remaining, setRemaining] = useState(seconds)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    if (remaining <= 0) return
    const t = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000)
    return () => clearInterval(t)
  }, [running, remaining])

  useEffect(() => {
    if (remaining === 0 && 'vibrate' in navigator) {
      navigator.vibrate?.(200)
    }
  }, [remaining])

  const percent = ((seconds - remaining) / seconds) * 100
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/60 flex items-center justify-center px-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="glass rounded-3xl p-8 flex flex-col items-center w-full max-w-xs"
        >
          <p className="text-sm font-semibold text-(--color-ink-muted) mb-4">{label}</p>
          <div className="relative w-44 h-44 flex items-center justify-center mb-6">
            <svg width={176} height={176} className="-rotate-90 absolute">
              <circle cx={88} cy={88} r={80} stroke="var(--color-surface-muted)" strokeWidth={10} fill="none" />
              <circle
                cx={88}
                cy={88}
                r={80}
                stroke={remaining === 0 ? 'var(--color-secondary)' : 'var(--color-primary)'}
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 80}
                strokeDashoffset={2 * Math.PI * 80 * (1 - percent / 100)}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
            <span className="text-4xl font-extrabold text-(--color-ink) tabular-nums">
              {mm}:{ss}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRemaining(seconds)}
              className="w-11 h-11 rounded-full bg-(--color-surface-muted) flex items-center justify-center text-(--color-ink)"
            >
              <RotateCcw size={18} />
            </button>
            <button
              onClick={() => setRunning((r) => !r)}
              className="w-14 h-14 rounded-full bg-(--color-primary) flex items-center justify-center text-white"
            >
              {running ? <Pause size={22} /> : <Play size={22} />}
            </button>
            <button
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-(--color-surface-muted) flex items-center justify-center text-(--color-ink)"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
