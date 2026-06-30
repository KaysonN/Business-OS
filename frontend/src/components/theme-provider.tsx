import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ThemeProviderProps } from 'next-themes'
import { DEFAULT_THEME, THEME_IDS } from '@/lib/themes'

type BusinessOSThemeProviderProps = Omit<ThemeProviderProps, 'attribute' | 'themes'>

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  enableSystem = false,
  disableTransitionOnChange = true,
  ...props
}: BusinessOSThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme={defaultTheme}
      themes={[...THEME_IDS]}
      enableSystem={enableSystem}
      disableTransitionOnChange={disableTransitionOnChange}
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
