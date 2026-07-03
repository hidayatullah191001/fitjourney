import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export function TopBar({
  title,
  showBack,
  action,
}: {
  title: string
  showBack?: boolean
  action?: React.ReactNode
}) {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-30 glass safe-top">
      <div className="mx-auto max-w-md flex items-center gap-2 px-4 py-3.5">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 rounded-full text-(--color-ink) active:bg-(--color-surface-muted)"
            aria-label="Back"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="text-lg font-bold text-(--color-ink) flex-1 truncate">{title}</h1>
        {action}
      </div>
    </header>
  )
}
