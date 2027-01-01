'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

const subscribe = () => () => {}

function useIsDark() {
  const { resolvedTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  return mounted ? resolvedTheme !== 'light' : true
}

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme()
  const isDark = useIsDark()
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={label}
      title={label}
      suppressHydrationWarning
      className={cn(
        'size-10 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className ?? 'flex',
      )}
    >
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="size-5 dark:hidden" aria-hidden />
    </button>
  )
}

export function ThemeSwitch({ className }: { className?: string }) {
  const { setTheme } = useTheme()
  const isDark = useIsDark()

  const option = (active: boolean) =>
    cn(
      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
      active
        ? 'bg-primary text-primary-foreground'
        : 'text-muted-foreground hover:text-foreground',
    )

  return (
    <div
      role="group"
      aria-label="Appearance"
      className={cn('flex items-center gap-1 rounded-full border border-border bg-secondary p-1', className)}
    >
      <button
        type="button"
        aria-pressed={!isDark}
        onClick={() => setTheme('light')}
        className={option(!isDark)}
      >
        <Sun className="size-4" aria-hidden /> Light
      </button>
      <button
        type="button"
        aria-pressed={isDark}
        onClick={() => setTheme('dark')}
        className={option(isDark)}
      >
        <Moon className="size-4" aria-hidden /> Dark
      </button>
    </div>
  )
}
