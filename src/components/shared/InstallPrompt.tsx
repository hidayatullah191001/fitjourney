import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X, Share } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function isIOS() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [visible, setVisible] = useState(false)
  const [showIOSHint, setShowIOSHint] = useState(false)

  useEffect(() => {
    if (isStandalone()) return
    const dismissed = localStorage.getItem('fj-install-dismissed')
    if (dismissed) return

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setVisible(true)
    }
    window.addEventListener('beforeinstallprompt', handler)

    if (isIOS()) {
      const t = setTimeout(() => setVisible(true), 3000)
      return () => {
        clearTimeout(t)
        window.removeEventListener('beforeinstallprompt', handler)
      }
    }

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const dismiss = () => {
    setVisible(false)
    localStorage.setItem('fj-install-dismissed', '1')
  }

  const install = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      await deferredPrompt.userChoice
      setDeferredPrompt(null)
      setVisible(false)
    } else if (isIOS()) {
      setShowIOSHint(true)
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-20 left-3 right-3 z-50 mx-auto max-w-md"
        >
          <div className="glass rounded-2xl p-4 shadow-xl flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-(--color-primary) flex items-center justify-center shrink-0">
              <Download size={20} color="white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-(--color-ink)">Install FitJourney</p>
              <p className="text-xs text-(--color-ink-muted) mt-0.5">
                {showIOSHint
                  ? 'Tap the Share icon, then "Add to Home Screen".'
                  : 'Add to your home screen for offline access, just like a native app.'}
              </p>
              <div className="flex gap-2 mt-2.5">
                <Button size="sm" onClick={install}>
                  {showIOSHint ? <Share size={14} /> : <Download size={14} />}
                  {showIOSHint ? 'Got it' : 'Install'}
                </Button>
                <Button size="sm" variant="ghost" onClick={dismiss}>
                  Not now
                </Button>
              </div>
            </div>
            <button onClick={dismiss} className="text-(--color-ink-muted) p-1">
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
