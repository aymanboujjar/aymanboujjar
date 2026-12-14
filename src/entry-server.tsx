import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppRoutes from './AppRoutes'
import { basenameFor, languageOf } from './lib/locale'

/** The same components and content are delivered to people and crawlers. */
export function renderPage(url: string) {
  const language = languageOf(url)
  return renderToString(<StaticRouter basename={basenameFor(language)} location={url}><AppProvider language={language}><AppRoutes /></AppProvider></StaticRouter>)
}
