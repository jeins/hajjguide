import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Workbox } from 'workbox-window'

import App from './App'
import './styles/globals.css'
import './styles/arabic.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found.')
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const workbox = new Workbox('/sw.js')
    void workbox.register()
  })
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
)
