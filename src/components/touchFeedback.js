const cards = '.toolkit li[data-hover], .formal article, .formal-stat, ' +
  '.hireswipe :is(h2, h3, h4, .chapter-meta span, li, p, img, figcaption), ' +
  '.fitverse :is(h2, h3, .chapter-meta span, li, p), ' +
  '.taskflow :is(h2, h3, li, figure, .taskflow-motto)'
const controls = 'button:enabled, a[href], .inquiry-choice'

// One active gesture for the mounted route. Native clicks still own activation.
export function bindTouchFeedback() {
  const root = document.documentElement
  const listeners = new AbortController()
  const options = { capture: true, passive: true, signal: listeners.signal }
  let gesture

  function clear() {
    gesture?.abort()
    gesture = undefined
  }

  function detectMouse(event) {
    if (event.pointerType !== 'mouse') return
    root.setAttribute('data-mouse', '')
    document.removeEventListener('pointermove', detectMouse, true)
  }

  function start(event) {
    clear()
    if (event.pointerType === 'mouse') {
      if (!root.hasAttribute('data-mouse')) detectMouse(event)
      return
    }

    // Safari may retain :hover after release. A real mouse can resume it on hybrids.
    if (root.hasAttribute('data-mouse')) {
      root.removeAttribute('data-mouse')
      document.addEventListener('pointermove', detectMouse, options)
    }
    if (!event.isPrimary || event.button !== 0) return
    const card = event.target.closest(cards)
    const target = card || event.target.closest(controls)
    if (!target || target.closest('[aria-disabled="true"], [aria-hidden="true"]')) return

    const { pointerId, clientX, clientY } = event
    gesture = new AbortController()
    const active = { ...options, signal: gesture.signal }
    const show = () => target.setAttribute('data-touch-press', '')
    // Give a swipe time to start before colouring an informational card.
    const timer = card ? setTimeout(show, 65) : null
    if (!card) show()
    active.signal.addEventListener('abort', () => {
      clearTimeout(timer)
      target.removeAttribute('data-touch-press')
    }, { once: true })

    document.addEventListener('pointermove', move => {
      if (move.pointerId === pointerId && Math.hypot(move.clientX - clientX, move.clientY - clientY) > 8) clear()
    }, active)
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      document.addEventListener(type, end => {
        if (end.pointerId === pointerId) clear()
      }, active)
    }
    document.addEventListener('scroll', clear, active)
    document.addEventListener('visibilitychange', clear, active)
    window.addEventListener('blur', clear, { signal: gesture.signal })
    window.addEventListener('pagehide', clear, active)
  }

  document.addEventListener('pointerdown', start, options)
  if (!root.hasAttribute('data-mouse')) document.addEventListener('pointermove', detectMouse, options)
  return () => {
    clear()
    listeners.abort()
  }
}
