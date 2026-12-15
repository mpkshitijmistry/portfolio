import { useLayoutEffect, useRef, useState } from 'react'
import { touchFeedback } from './touchFeedback.js'
import '../styles/NavigationSidebar.css'

const items = ['ME', 'WORK', 'CONTACT', 'FORMAL']
const routes = { ME: '/me', CONTACT: '/contact', FORMAL: '/formal' }

// Same 80-unit cap height and stroke weights as the loader wordmark.
const letters = {
  M: [92, 'M0 0H34L46 39L58 0H92V80H68V39L55 80H37L24 39V80H0Z'],
  E: [60, 'M0 0H60V20H25V30H56V49H25V60H60V80H0Z'],
  W: [106, 'M0 0H25L33 43L42 0H64L73 43L81 0H106L87 80H61L53 42L45 80H19Z'],
  O: [78, 'M39 0Q78 0 78 40T39 80T0 40T39 0ZM39 21Q26 21 26 40T39 59T52 40T39 21Z'],
  R: [72, 'M0 0H40Q69 0 69 27Q69 44 54 50L72 80H43L30 55H25V80H0ZM25 20V36H35Q44 36 44 28Q44 20 35 20Z'],
  K: [74, 'M0 0H25V30L44 0H73L46 38L74 80H43L25 49V80H0Z'],
  C: [76, 'M76 34H50Q49 21 38 21Q26 21 26 40T38 59Q49 59 50 46H76Q74 80 38 80Q0 80 0 40T38 0Q74 0 76 34Z'],
  N: [74, 'M0 0H25L50 39V0H74V80H49L24 41V80H0Z'],
  T: [66, 'M0 0H66V22H46V80H20V22H0Z'],
  A: [82, 'M0 80L26 0H56L82 80H55L52 68H30L27 80ZM35 49H47L41 25Z'],
  F: [60, 'M0 0H60V21H25V33H56V54H25V80H0Z'],
  L: [57, 'M0 0H25V58H57V80H0Z'],
}

const labels = items.map(label => {
  let x = 0
  const glyphs = Array.from(label, (letter, index) => {
    const [width, path] = letters[letter]
    const offset = x
    x += width + 4
    return <path key={index} transform={`translate(${offset})`} d={path} />
  })
  return { label, glyphs, width: x - 4 }
})
const maxWidth = Math.max(...labels.map(item => item.width))

export default function NavigationSidebar() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const toggle = useRef(null)

  useLayoutEffect(() => {
    if (!open) return
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus({ preventScroll: true })
      }
    }
    const closeOnNavigation = () => setOpen(false)
    const mobile = matchMedia('(max-width: 600px), (pointer: coarse) and (max-width: 960px) and (orientation: landscape)')
    const behind = document.querySelectorAll('main, #home-button, .vinyl-player')
    function isolateMenu() {
      behind.forEach(element => { element.inert = mobile.matches })
    }
    isolateMenu()
    mobile.addEventListener('change', isolateMenu)
    window.addEventListener('popstate', closeOnNavigation)
    window.addEventListener('keydown', close)
    window.addEventListener('hashchange', closeOnNavigation)
    return () => {
      mobile.removeEventListener('change', isolateMenu)
      behind.forEach(element => { element.inert = false })
      window.removeEventListener('popstate', closeOnNavigation)
      window.removeEventListener('keydown', close)
      window.removeEventListener('hashchange', closeOnNavigation)
    }
  }, [open])

  return (
    <nav className="sidebar" aria-label="Main" data-open={open}>
      <button
        ref={toggle}
        {...touchFeedback}
        type="button"
        aria-expanded={open}
        aria-controls="sidebar-panel"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen(value => !value)}
      >
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M2 20 19 3 24 8 15 17H38V23H15L24 32 19 37Z" />
        </svg>
      </button>
      <div id="sidebar-panel" aria-hidden={!open}>
        <ul>
          {labels.map(({ label, glyphs }, index) => (
            <li key={label} style={{ '--order': index, '--reverse': labels.length - index - 1 }}>
              <button
                type="button"
                aria-label={label}
                {...touchFeedback}
                aria-pressed={routes[label] ? undefined : selected === label}
                disabled={!open}
                onClick={() => {
                  if (!routes[label]) return setSelected(label)
                  setOpen(false)
                  toggle.current.focus({ preventScroll: true })
                  // Layout resets the incoming route. Don't jump the outgoing page first.
                  if (location.pathname === routes[label]) window.scrollTo(0, 0)
                  else location.hash = routes[label]
                }}
              >
                <svg aria-hidden="true" viewBox={`0 0 ${maxWidth} 80`} fillRule="evenodd">
                  {glyphs}
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

