import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'

import App from './App'
import './styles/globals.css'
import './styles/arabic.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found.')
}

if (import.meta.env.PROD) {
  registerSW({
    immediate: true,
  })
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
