const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')

export const env = {
  appName: import.meta.env.VITE_APP_NAME ?? 'Lumiere',
  apiUrl: trimTrailingSlash(import.meta.env.VITE_API_URL ?? 'http://localhost:3000'),
  apiPrefix: import.meta.env.VITE_API_PREFIX ?? '/api',
} as const

export const apiBaseUrl = `${env.apiUrl}${env.apiPrefix.startsWith('/') ? '' : '/'}${env.apiPrefix.replace(/^\/+/, '')}`
