import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Enter does not reliably hold :active for the duration of a key press.
function showKeyPress(event) {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
  const control = event.target.closest('button, a[href], [role="button"]')
  if (!control) return
  if (event.key === 'Enter' || (event.key === ' ' && !control.matches('a[href]'))) {
    control.dataset.keyPress = event.key
  }
}

function clearKeyPress(event) {
  const control = document.querySelector('[data-key-press]')
  if (control && (!event.key || event.key === control.dataset.keyPress)) {
    delete control.dataset.keyPress
  }
}

const listeners = new AbortController()
const options = { signal: listeners.signal, capture: true }
document.addEventListener('keydown', showKeyPress, options)
document.addEventListener('keyup', clearKeyPress, options)
document.addEventListener('focusout', clearKeyPress, options)
window.addEventListener('blur', clearKeyPress, options)

if (import.meta.hot) {
  import.meta.hot.dispose(() => listeners.abort())
}
