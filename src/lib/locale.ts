import type { Language } from '../contexts/useAppContext'

/** English lives at /, French under /fr. The URL is the only source of the language. */
export const languageOf = (path: string): Language => /^\/fr(\/|$)/.test(path) ? 'fr' : 'en'
export const basenameFor = (language: Language) => language === 'fr' ? '/fr' : undefined
/** Takes a path without the /fr prefix, as the router reports it. */
export const localizedPath = (path: string, language: Language) =>
  language === 'fr' ? (path === '/' ? '/fr' : `/fr${path}`) : path
