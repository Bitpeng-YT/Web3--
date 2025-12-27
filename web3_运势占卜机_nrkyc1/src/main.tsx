import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// ──────────────────────────────────────────────────────────────────────
// Prevent TronLink extension from throwing a read‑only property error
// The extension attempts to write to `window.tronWeb`.  By redefining
// the property as writable and configurable we allow the extension to
// set it without crashing the preview.
// ──────────────────────────────────────────────────────────────────────
if (typeof window !== 'undefined') {
  try {
    const descriptor = Object.getOwnPropertyDescriptor(window, 'tronWeb')
    if (descriptor && !descriptor.writable) {
      Object.defineProperty(window, 'tronWeb', {
        value: undefined,
        writable: true,
        configurable: true,
      })
    }
  } catch {
    // If anything goes wrong we silently ignore – the app will still work
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
