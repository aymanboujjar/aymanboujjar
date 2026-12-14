import { useState, type ReactNode } from 'react'
import { AppContext, type Language, type Theme } from './useAppContext'
export function AppProvider({ children, language: selectedLanguage = 'en' }: { children: ReactNode; language?: Language }) {
  const [theme, setTheme] = useState<Theme>('dark')
  return <AppContext.Provider value={{
    selectedLanguage,
    theme,
    toggleTheme: () => setTheme(previous => previous === 'dark' ? 'light' : 'dark'),
    isDark: theme === 'dark',
  }}>{children}</AppContext.Provider>
}
