import { useLayoutEffect, useRef, useState } from 'react'
import DisplayText from './DisplayText.jsx'
import '../styles/MePage.css'

const capabilities = [
  {
    word: 'BUILD.',
    label: '01 / DEVELOPMENT',
    heading: 'From ideas to digital experiences.',
    description: 'Whether it\'s a website, an e-commerce platform or custom business software, I help turn your requirements into functional digital solutions.',
    tags: 'WEB DEVELOPMENT / CUSTOM SOFTWARE / E-COMMERCE',
  },
  {
    word: 'GROW.',
    label: '02 / DIGITAL MARKETING',
    heading: 'Good products deserve attention.',
    description: 'I help brands establish their digital presence, connect with the right audiences and explore strategies for growth through social media and digital marketing.',
    tags: 'SOCIAL MEDIA / CONTENT STRATEGY / DIGITAL MARKETING',
  },
  {
    word: 'UNDERSTAND.',
    label: '03 / DATA & BUSINESS ANALYTICS',
    heading: 'There\'s a story behind every number.',
    description: 'I turn raw business and e-commerce data into meaningful insights, helping identify sales trends, customer behaviour and opportunities for growth.',
    tags: 'DATA ANALYTICS / BUSINESS INTELLIGENCE / E-COMMERCE INSIGHTS',
  },
  {
    word: 'AUTOMATE.',
    label: '04 / INTELLIGENT AUTOMATION',
    heading: 'Work smarter, not harder.',
    description: 'From repetitive business processes to website and WhatsApp chatbots, I build automation solutions designed to save time and simplify everyday operations.',
    tags: 'WORKFLOW AUTOMATION / CHATBOTS / API INTEGRATIONS',
  },
]

function Portrait({ src }) {
  return (
    <div className="portrait" data-reveal="">
      {src ? <img src={src} alt="Kshitij Mistry" /> : 'YOUR PHOTOGRAPH'}
    </div>
  )
}

function Panel({ active }) {
  const [shown, setShown] = useState(active)

  return (
    <div className="me-panel" id="capability-panel" aria-live="polite" aria-atomic="true">
      <div className="me-panel__stack" data-closing={shown !== active}
        onAnimationEnd={event => {
          if (event.animationName === 'me-close') setShown(active)
        }}>
        <div className="me-prompt" aria-hidden={shown !== null}>
          <h3>DIFFERENT PROBLEMS.<br />DIFFERENT TOOLS.<br />ONE CURIOUS MIND.</h3>
          <p>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 12H3M11 4L3 12L11 20" />
            </svg>{' '}
            Explore a word to discover more.
          </p>
        </div>
        {capabilities.map(item => (
          <div key={item.word} aria-hidden={shown !== item}>
            <p className="me-label">{item.label}</p>
            <h3>{item.heading}</h3>
            <p>{item.description}</p>
            <p className="me-tags">{item.tags}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Capabilities() {
  const [active, setActive] = useState(null)
  const pointer = useRef(null)

  return (
    <div className="me-explore"
      onPointerLeave={event => {
        if (event.pointerType === 'mouse') setActive(null)
      }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setActive(null)
      }}>
      <div className="me-words">
        {capabilities.map(item => (
          <button key={item.word} type="button" aria-label={item.word}
            aria-controls="capability-panel" aria-pressed={active === item}
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setActive(item)
            }}
            onPointerDown={event => { pointer.current = event.pointerType }}
            onPointerCancel={() => { pointer.current = null }}
            onFocus={event => {
              if (event.target.matches(':focus-visible')) setActive(item)
            }}
            onClick={event => {
              const toggle = event.detail && pointer.current !== 'mouse'
              setActive(toggle && active === item ? null : item)
              pointer.current = null
            }}>
            <DisplayText lineWidth={784}>{item.word}</DisplayText>
            <svg aria-hidden="true" width=".74em" height="1em" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M3 21L21 3M5 3H21V19" />
            </svg>
          </button>
        ))}
      </div>
      <Panel active={active} />
    </div>
  )
}

export default function MePage() {
  const page = useRef(null)
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.removeAttribute('data-waiting')
        observer.unobserve(entry.target)
      }
    })
    const elements = page.current.querySelectorAll('[data-reveal]')
    elements.forEach(element => {
      element.dataset.waiting = ''
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <main className="me" tabIndex={-1} ref={page}>
      <section aria-labelledby="me-title">
        <div className="me-row me-label">
          <span>01 / A LITTLE ABOUT ME</span>
        </div>
        <h1 id="me-title" aria-label="HELLO, I'M KSHITIJ.">
          <DisplayText lineWidth={609}>HELLO,</DisplayText>
          <DisplayText accentFrom={4}>I'M KSHITIJ.</DisplayText>
        </h1>
        <div className="me-intro">
          <Portrait />
          <div className="me-copy" data-reveal="">
            <p>I'm Kshitij, a computer science student, creative technologist and curious mind based in Vadodara, India.</p>
            <p>I work at the intersection of technology, design, data and business. I'm interested in more than just building websites — I want to understand how businesses work, what makes them grow and how technology can make things simpler.</p>
            <p>From creating digital experiences and exploring marketing strategies to turning raw data into meaningful insights and automating repetitive tasks, I enjoy connecting the dots between ideas and execution.</p>
            <p><strong>Always curious.<br />Always experimenting.<br />Always a work in progress.</strong></p>
          </div>
        </div>
      </section>
      <section className="me-capabilities" aria-labelledby="capabilities-title" data-reveal="">
        <p className="me-label">02 / WHAT I BRING TO THE TABLE</p>
        <h2 id="capabilities-title" aria-label="LET'S MAKE THINGS HAPPEN.">
          <DisplayText lineWidth={1570}>LET'S MAKE</DisplayText>
          <DisplayText lineWidth={1570}>THINGS HAPPEN.</DisplayText>
        </h2>
        <Capabilities />
      </section>
      <div className="me-row me-label">
        <span>ALWAYS CURIOUS. ALWAYS EXPERIMENTING.</span>
        <span>STILL FIGURING THINGS OUT.</span>
      </div>
    </main>
  )
}
