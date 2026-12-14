import { useLayoutEffect, useRef } from 'react'
import DisplayText from './DisplayText.jsx'
import '../styles/FormalPage.css'

const certificatesUrl = 'https://www.credly.com/users/kshitij-mistry.ef90da21'
const competencies = [
  ['WEB DEVELOPMENT', 'HTML / CSS / JavaScript / Angular / TypeScript / Supabase'],
  ['PROGRAMMING', 'Python / SQL / C / C++ / Java'],
  ['DATA & DATABASES', 'NumPy / Pandas / Matplotlib / Seaborn / MySQL / SQLite'],
  ['CS FUNDAMENTALS', 'Data Structures & Algorithms / Sorting & Searching / Trees / Graphs'],
  ['DEVELOPMENT TOOLS', 'Git / GitHub / VS Code / Jupyter Notebook / Google Colab'],
]

const projects = [
  {
    name: 'HIRESWIPE.',
    status: 'IN DEVELOPMENT',
    description: 'A swipe-based recruitment platform designed to help candidates and companies discover one another through swipe-based matching.',
    tags: 'ANGULAR / TYPESCRIPT / SUPABASE',
  },
  {
    name: 'FITVERSE.',
    status: 'IN DEVELOPMENT',
    description: 'A fitness-tracking application focused on everyday wellness metrics, including calories, sleep and steps, with AI-assisted support planned as part of the user experience.',
    tags: 'FITNESS / WELLNESS / AI ASSISTANCE (PLANNED)',
  },
  {
    name: 'TASKFLOW.',
    status: 'COMPANY SKILLS ASSESSMENT',
    description: 'A task-management web application developed as part of a company-provided assessment of web development skills, focused on creating a usable interface and iterating on the application.',
    tags: 'WEB DEVELOPMENT / TASK MANAGEMENT',
  },
]

const achievements = [
  ['50+', 'Coding problems solved on LeetCode and GeeksforGeeks across arrays, strings, trees and dynamic programming.'],
  ['95%+', 'Assessment scores in the Python using AI specialization on Coursera.'],
  ['TOP 20%', 'Placed in the top 20% of a college-level coding contest with more than 100 participants.'],
  ['02', 'Inter-department hackathons co-organized.'],
]

const certifications = [
  ['PYTHON ESSENTIALS 1 & 2', 'CISCO'],
  ['AWS ACADEMY GRADUATE — CLOUD FOUNDATIONS', 'AWS ACADEMY'],
  ['NETWORKING BASICS', 'CISCO'],
  ['PYTHON USING AI', 'COURSERA SPECIALIZATION'],
]

const email = 'mpkshitijmistry000850@gmail.com'
const contacts = [
  ['EMAIL', email, 'mailto:' + email],
  ['LINKEDIN', 'Kshitij Mistry', 'https://www.linkedin.com/in/kshitij-mistry-2a4741399/'],
  ['GITHUB', 'mpkshitijmistry', 'https://github.com/mpkshitijmistry'],
]
const external = { target: '_blank', rel: 'noopener noreferrer' }

function Action({ href, download = false, children }) {
  const Tag = href ? 'a' : 'button'
  const props = href ? { href, ...(download ? { download } : external) } : { disabled: true }
  return (
    <Tag className={download ? 'formal-action formal-cv' : 'formal-action'} {...props}
      aria-label={children}>
      {download ? <DisplayText>{children}</DisplayText> : children}
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d={download ? 'M12 1V16M5 9L12 16L19 9M2 21H22' : 'M3 21L20 4M4 4H20V20'} />
      </svg>
    </Tag>
  )
}

function Portrait() {
  return (
    <div className="formal-photo">
      <img
        src="/images/formal-portrait.webp"
        alt="Professional portrait of Kshitij Mistry"
        style={{ objectPosition: 'center' }}
      />
    </div>
  )
}

function IndexRows({ rows }) {
  return (
    <dl className="formal-index">
      {rows.map(([title, detail], i) => (
        <div key={title}>
          <dt><span className="formal-meta">0{i + 1}</span>{title}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function FormalPage() {
  const page = useRef(null)
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.dataset.reveal = 'visible'
        observer.unobserve(target)
      }
    })
    page.current.querySelectorAll('section, address, article, .formal-stat').forEach(node => {
      node.dataset.reveal = 'waiting'
      observer.observe(node)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <main className="formal" tabIndex={-1} ref={page}>
      <header className="formal-meta">
        <p>04 / FORMAL</p>
        <Portrait />
        <h1 aria-label="KSHITIJ MISTRY."><DisplayText>KSHITIJ MISTRY.</DisplayText></h1>
        <div className="formal-role">
          COMPUTER SCIENCE ENGINEERING<br />SOFTWARE &amp; WEB DEVELOPMENT
          <p>VADODARA, INDIA</p>
          <Action href={import.meta.env.CV_URL} download="Kshitij_Mistry_CV.pdf">DOWNLOAD CV</Action>
        </div>
        <div className="formal-pair">
          <span>GSFC UNIVERSITY / 2024–2028</span><span>PROFESSIONAL PROFILE</span>
        </div>
      </header>

      <section>
        <h2>01 / PROFESSIONAL PROFILE</h2>
        <h3 aria-label="THE PROFESSIONAL."><DisplayText>THE PROFESSIONAL.</DisplayText></h3>
        <div className="formal-panel formal-profile">
          <p>Third-year Computer Science Engineering student at GSFC University with a foundation in programming, data structures, databases and web development.</p>
          <p>Currently building practical applications while exploring opportunities to contribute to real products and grow through hands-on engineering experience.</p>
          <div className="formal-meta">OPEN TO SOFTWARE &amp; WEB DEVELOPMENT INTERNSHIPS</div>
        </div>
      </section>

      <section>
        <h2>02 / EDUCATION</h2>
        <h3 aria-label="2024—2028."><DisplayText accentFrom={4} accentTo={5}>2024—2028.</DisplayText></h3>
        <div className="formal-degree">
          <strong>GSFC UNIVERSITY</strong>
          <p>Bachelor of Engineering (B.E.)<br />Computer Science Engineering</p>
          Vadodara, Gujarat, India
        </div>
        <div className="formal-meta formal-pair"><span>CURRENTLY PURSUING</span><span>THIRD YEAR</span></div>
      </section>

      <section className="formal-competencies">
        <h2>03 / TECHNICAL COMPETENCIES</h2>
        <IndexRows rows={competencies} />
      </section>

      <section>
        <h2>04 / SELECTED PROJECTS</h2>
        <div className="formal-grid">
          {projects.map(({ name, status, description, tags }, i) => (
            <article className="formal-panel" key={name}>
              <div className="formal-meta formal-pair"><span>0{i + 1}</span><span>{status}</span></div>
              <h3 aria-label={name}><DisplayText>{name}</DisplayText></h3>
              <p>{description}</p>
              <div className="formal-meta">{tags}</div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>05 / ACHIEVEMENTS &amp; ACTIVITIES</h2>
        <div className="formal-grid formal-stats">
          {achievements.map(([value, description]) => (
            <div className="formal-panel formal-stat" key={value}>
              <h3 aria-label={value}><DisplayText lineWidth={499}>{value}</DisplayText></h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
        <p className="formal-meta">ACTIVE UNIVERSITY CODING CLUB MEMBER.</p>
      </section>

      <section>
        <h2>06 / CERTIFICATIONS</h2>
        <IndexRows rows={certifications} />
        <Action href={certificatesUrl}>VIEW CERTIFICATES</Action>
      </section>

      <address>
        {contacts.map(([label, text, href]) => (
          <a key={label} href={href} {...(href.startsWith('https:') ? external : {})}>
            <span className="formal-meta">{label}</span>{text}
          </a>
        ))}
      </address>
      <div className="formal-meta formal-pair">
        <span>ALWAYS LEARNING. ALWAYS EVOLVING.</span><span>PROFESSIONAL PROFILE</span>
      </div>
    </main>
  )
}
