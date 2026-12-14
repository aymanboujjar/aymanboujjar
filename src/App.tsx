import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes'
export default function App({ basename }: { basename?: string }) {
  return <BrowserRouter basename={basename}><AppRoutes /></BrowserRouter>
}
