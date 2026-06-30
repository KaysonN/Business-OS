import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'
import { ThemeSwitcher } from '@/components/theme-switcher'

export function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-8">
      <div className="absolute right-6 top-6">
        <ThemeSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-lg flex-col items-center gap-6 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
          <Building2 className="h-8 w-8 text-primary" aria-hidden />
        </div>

        <div className="space-y-2">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground">
            Business OS
          </h1>
          <p className="text-balance text-muted-foreground">
            Plataforma operacional modular para pequenas e médias empresas.
          </p>
        </div>

        <TokenPreview />
      </motion.div>
    </main>
  )
}

function TokenPreview() {
  const swatches = [
    { token: 'primary', className: 'bg-primary' },
    { token: 'secondary', className: 'bg-secondary' },
    { token: 'accent', className: 'bg-accent' },
    { token: 'success', className: 'bg-success' },
    { token: 'warning', className: 'bg-warning' },
    { token: 'destructive', className: 'bg-destructive' },
    { token: 'info', className: 'bg-info' },
  ] as const

  return (
    <div className="w-full rounded-lg border border-border bg-card p-4 shadow-sm">
      <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Design Tokens
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {swatches.map(({ token, className }) => (
          <div key={token} className="flex flex-col items-center gap-1">
            <div
              className={`h-8 w-8 rounded-md border border-border ${className}`}
              title={`--${token}`}
            />
            <span className="text-xs capitalize text-muted-foreground">{token}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
