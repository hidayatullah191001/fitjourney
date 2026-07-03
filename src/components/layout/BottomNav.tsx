import { NavLink } from 'react-router-dom'
import { Home, UtensilsCrossed, Dumbbell, BarChart3, User } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const TABS = [
  { to: '/', icon: Home, label: 'Home', end: true },
  { to: '/meals', icon: UtensilsCrossed, label: 'Meals' },
  { to: '/workout', icon: Dumbbell, label: 'Workout' },
  { to: '/reports', icon: BarChart3, label: 'Reports' },
  { to: '/profile', icon: User, label: 'Profile' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass safe-bottom border-t-0">
      <div className="mx-auto max-w-md flex items-center justify-around px-2 pt-2 pb-1.5">
        {TABS.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition-colors min-w-[56px]',
                isActive ? 'text-(--color-primary)' : 'text-(--color-ink-muted)'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn('text-[10px] font-medium', isActive && 'font-bold')}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
