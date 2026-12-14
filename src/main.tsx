import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppProvider } from './contexts/AppContext.tsx'
import { basenameFor, languageOf } from './lib/locale'

const language = languageOf(window.location.pathname)
document.documentElement.lang = language

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <AppProvider language={language}>
        <App basename={basenameFor(language)} />
      </AppProvider>
  </StrictMode>,
)