import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 22 + 8)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(onDone, 350)
        }
        return next
      })
    }, 180)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-gradient-to-br from-(--color-primary) via-(--color-primary-dark) to-(--color-secondary)">
      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 14 }}
        className="w-24 h-24 rounded-[28px] bg-white/15 backdrop-blur-md flex items-center justify-center mb-5 shadow-2xl"
      >
        <Flame size={46} color="white" strokeWidth={2.2} />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="text-white text-2xl font-extrabold tracking-tight"
      >
        FitJourney
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-white/80 text-sm mt-1 mb-8"
      >
        30 Days Body Transformation
      </motion.p>
      <div className="w-40 h-1.5 rounded-full bg-white/25 overflow-hidden">
        <motion.div
          className="h-full bg-white rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
