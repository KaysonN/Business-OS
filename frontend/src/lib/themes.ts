/**
 * Registro central de temas da aplicação.
 * Para adicionar um novo tema: inclua aqui e crie o arquivo CSS correspondente em styles/themes/.
 */
export const APP_THEMES = [
  {
    id: 'corporate',
    label: 'Corporate',
    description: 'Visual sério e profissional para uso corporativo diário.',
  },
  {
    id: 'dark-executive',
    label: 'Dark Executive',
    description: 'Versão escura premium com fundo grafite e azul de destaque.',
  },
] as const

export type AppTheme = (typeof APP_THEMES)[number]['id']

export const DEFAULT_THEME: AppTheme = 'corporate'

export const THEME_IDS: AppTheme[] = APP_THEMES.map((theme) => theme.id)

export function isAppTheme(value: string): value is AppTheme {
  return THEME_IDS.includes(value as AppTheme)
}

export function getThemeMeta(themeId: AppTheme) {
  return APP_THEMES.find((theme) => theme.id === themeId)
}

/** Tokens semânticos disponíveis em todos os temas (referência para TypeScript/docs). */
export const SEMANTIC_COLOR_TOKENS = [
  'background',
  'foreground',
  'primary',
  'secondary',
  'muted',
  'accent',
  'card',
  'popover',
  'border',
  'input',
  'ring',
  'success',
  'warning',
  'destructive',
  'info',
] as const

export type SemanticColorToken = (typeof SEMANTIC_COLOR_TOKENS)[number]
