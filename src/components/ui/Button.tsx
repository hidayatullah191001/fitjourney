import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
}

const VARIANTS: Record<string, string> = {
  primary: 'bg-(--color-primary) text-white shadow-md shadow-blue-600/20 active:scale-[0.98]',
  secondary: 'bg-(--color-secondary) text-white shadow-md shadow-emerald-600/20 active:scale-[0.98]',
  accent: 'bg-(--color-accent) text-white shadow-md shadow-orange-600/20 active:scale-[0.98]',
  outline: 'border border-(--color-border) text-(--color-ink) bg-transparent active:scale-[0.98]',
  ghost: 'bg-(--color-surface-muted) text-(--color-ink) active:scale-[0.98]',
}

const SIZES: Record<string, string> = {
  sm: 'text-sm px-3 py-1.5 rounded-xl',
  md: 'text-sm px-4 py-2.5 rounded-2xl',
  lg: 'text-base px-6 py-3.5 rounded-2xl',
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'font-semibold transition-transform duration-150 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center gap-2',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    />
  )
}
