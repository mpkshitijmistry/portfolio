import { useLayoutEffect, useRef, useState } from 'react'
import DisplayText from './DisplayText.jsx'
import InquiryForm from './InquiryForm.jsx'
import '../styles/ContactPage.css'

const email = 'mpkshitijmistry000850@gmail.com'
const links = [
  ['LINKEDIN', 'CONNECT WITH ME', 'https://www.linkedin.com/in/kshitij-mistry-2a4741399/'],
  ['GITHUB', 'EXPLORE MY CODE', 'https://github.com/mpkshitijmistry'],
]
const closing = 'GOOD THINGS START WITH A CONVERSATION.'

function Arrow() {
  return (
    <svg className="contact-arrow" aria-hidden="true" viewBox="0 0 32 32">
      <path d="M3 29 28 4M4 4H28V28" stroke="currentColor" strokeWidth="4" fill="none" />
    </svg>
  )
}

function DirectContact() {
  const [feedback, setFeedback] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback('Copied.')
    } catch {
      setFeedback('Copy unavailable. Select the address to copy it manually.')
    }
  }

  return (
    <section className="direct" aria-labelledby="direct-heading" data-reveal="">
      <p className="contact-meta">02 / THE DIRECT ROUTE</p>
      <h2 id="direct-heading" aria-label="NOT A FORM PERSON?">
        <DisplayText>NOT A FORM PERSON?</DisplayText>
      </h2>
      <p>No problem. Find me somewhere else.</p>
      <div className="direct-row">
        <span className="contact-meta">EMAIL</span>
        <a href={`mailto:${email}`}>{email.split('@')[0]}<wbr />@{email.split('@')[1]}</a>
        <button type="button" className="contact-meta" onClick={copyEmail}>COPY EMAIL</button>
        <span className="contact-meta" role="status">{feedback}</span>
      </div>
      {links.map(([label, text, href]) => (
        <a key={href} className="direct-row" href={href} target="_blank" rel="noopener noreferrer">
          <span className="contact-meta">{label}</span>
          <span>{text}</span>
          <Arrow />
        </a>
      ))}
    </section>
  )
}

export default function ContactPage() {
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
    page.current.querySelectorAll('[data-reveal]').forEach(node => {
      node.dataset.waiting = ''
      observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <main className="contact" ref={page} tabIndex={-1}>
      <header>
        <div className="contact-meta contact-pair">
          <span>03 / CONTACT</span>
          <span>OPEN FOR CONVERSATIONS</span>
        </div>
        <h1 aria-label="HAVE AN IDEA? LET'S TALK.">
          <DisplayText>HAVE AN IDEA?</DisplayText>
          <DisplayText>LET'S TALK.</DisplayText>
        </h1>
        <div className="contact-lead">
          <p>A project, a problem, a wild idea or just a hello. Tell me what you've got in mind, and we'll take it from there.</p>
          <Arrow />
        </div>
        <p className="contact-meta">{closing}</p>
      </header>
      <section aria-labelledby="inquiry-heading" data-reveal="">
        <p className="contact-meta">01 / THE INQUIRY</p>
        <InquiryForm arrow={<Arrow />} />
      </section>
      <DirectContact />
      <div className="contact-meta contact-pair">
        <span>{closing}</span>
        <span>VADODARA, INDIA.</span>
      </div>
    </main>
  )
}
