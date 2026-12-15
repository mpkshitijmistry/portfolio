import { useEffect, useState } from 'react'
import AngularSurface from './AngularSurface.jsx'
import DisplayText from './DisplayText.jsx'
import HeroSection from './HeroSection.jsx'
import TechStack from './TechStack.jsx'
import '../styles/ContactClosing.css'

const interval = [0.48, 0.6]
const keyboardInterval = [0.8, 1]
const title = "LET'S MAKE IT HAPPEN."

function bindReturn(track) {
  const closing = track.querySelectorAll('.closing-content')
  const returning = track.querySelectorAll('.closing-return')
  let moving = false
  return (progress, advancing) => {
    if (!moving && progress <= interval[1]) return
    moving = progress > interval[1]
    // Leave one pixel of tolerance for rounding the document's scroll extent.
    const matched = progress > 0.99 && track.getBoundingClientRect().bottom <= window.innerHeight + 1
    const lift = matched ? 1 : Math.max(0, (progress - interval[1]) / (1 - interval[1]))
    const correction = matched ? -track.firstElementChild.getBoundingClientRect().top : 0
    const shift = `calc(${-100 * lift}% + ${correction}px)`
    for (const node of closing) node.style.transform = moving ? `translateY(${shift})` : ''
    for (const node of returning) node.style.transform = moving ? `translateY(calc(100% + ${shift}))` : ''
    if (advancing && matched) window.scrollTo({ top: 0, behavior: 'instant' })
  }
}

function backToTop() {
  document.querySelector('main').focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
}

function ClosingContent({ copy }) {
  const Heading = copy ? 'div' : 'h2'
  const Link = copy ? 'div' : 'a'
  return (
    <div className="closing-content">
      <div className="closing-pair">
        <span>HAVE SOMETHING IN MIND?</span><span>DON'T BE A STRANGER.</span>
      </div>
      <Heading>
        <Link className="closing-link" href={copy ? undefined : '#/contact'} aria-label={copy ? undefined : title}>
          <DisplayText lineWidth={637}>LET'S MAKE</DisplayText>
          <DisplayText lineWidth={637}>IT HAPPEN.</DisplayText>
          <svg className="closing-arrow" aria-hidden="true" viewBox="0 0 200 96">
            <path d="M0 33H137L103 0H151L200 48L151 96H103L137 63H0Z" />
          </svg>
        </Link>
      </Heading>
      <div className="closing-pair">
        <span>VADODARA, INDIA</span><span>GOOD THINGS START WITH A CONVERSATION.</span>
      </div>
    </div>
  )
}

export default function ContactClosing() {
  const [keyboard, setKeyboard] = useState(false)

  useEffect(() => {
    function useKeyboard(event) {
      if (['End', 'Tab', 'PageDown', 'ArrowDown', ' '].includes(event.key)) setKeyboard(true)
    }
    function usePointer() {
      setKeyboard(false)
    }
    const controller = new AbortController()
    const options = { passive: true, signal: controller.signal }
    window.addEventListener('keydown', useKeyboard, options)
    window.addEventListener('pointerdown', usePointer, options)
    window.addEventListener('wheel', usePointer, options)
    return () => controller.abort()
  }, [])

  return (
    <>
      <AngularSurface className={keyboard ? 'closing keyboard-end' : 'closing'}
        interval={keyboard ? keyboardInterval : interval} bindMotion={keyboard ? undefined : bindReturn}>
        {copy => (
          <>
            <ClosingContent copy={copy} />
            <div className="closing-return" aria-hidden="true">
              <HeroSection decorative />
              {!copy && <TechStack decorative />}
            </div>
          </>
        )}
      </AngularSurface>
      <button type="button" className="closing-top" onClick={backToTop}>BACK TO TOP</button>
    </>
  )
}
