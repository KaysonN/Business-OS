import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { APP_THEMES } from '@/lib/themes'
import { cn } from '@/lib/utils'

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div
        className={cn(
          'h-9 w-[220px] rounded-md border border-border bg-muted',
          className,
        )}
        aria-hidden
      />
    )
  }

  return (
    <div
      className={cn(
        'inline-flex rounded-md border border-border bg-card p-1 shadow-sm',
        className,
      )}
      role="group"
      aria-label="Selecionar tema"
    >
      {APP_THEMES.map(({ id, label }) => {
        const isActive = theme === id
        const Icon = id === 'corporate' ? Sun : Moon

        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            className={cn(
              'inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isActive
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
            )}
            aria-pressed={isActive}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </button>
        )
      })}
    </div>
  )
}
