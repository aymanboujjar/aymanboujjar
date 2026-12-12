import { useEffect, useState, type ReactNode } from 'react'
import { AppContext, type Language, type Theme } from './useAppContext'
const LANGUAGE_KEY = 'language'
// Also runs during prerender, where localStorage does not exist.
function storedLanguage(): Language {
  try { return localStorage.getItem(LANGUAGE_KEY) === 'fr' ? 'fr' : 'en' } catch { return 'en' }
}
export function AppProvider({ children }: { children: ReactNode }) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(storedLanguage)
  const [theme, setTheme] = useState<Theme>('dark')
  useEffect(() => {
    document.documentElement.lang = selectedLanguage
    try { localStorage.setItem(LANGUAGE_KEY, selectedLanguage) } catch { /* storage blocked: keep the choice for this visit */ }
  }, [selectedLanguage])
  return <AppContext.Provider value={{
    selectedLanguage,
    theme,
    toggleLanguage: () => setSelectedLanguage(previous => previous === 'en' ? 'fr' : 'en'),
    toggleTheme: () => setTheme(previous => previous === 'dark' ? 'light' : 'dark'),
    isDark: theme === 'dark',
  }}>{children}</AppContext.Provider>
}
