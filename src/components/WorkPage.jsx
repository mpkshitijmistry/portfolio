import DisplayText from './DisplayText.jsx'
import HireSwipe from './work/HireSwipe.jsx'
import FitVerse from './work/FitVerse.jsx'
import TaskFlow from './work/TaskFlow.jsx'
import { projects } from './work/projects.js'
import '../styles/WorkPage.css'

const Preview = import.meta.env.DEV && new URLSearchParams(location.search).has('chapters')
  ? (await import('./work/WorkPreview.jsx')).default
  : null

function WorkOpening() {
  return (
    <header className="work-opening">
      <div className="work-row">
        <span>02 / SELECTED WORK</span>
        <span>2025 — 2026</span>
      </div>
      <div className="work-title">
        <h1 aria-label="Things I build.">
          <DisplayText>THINGS</DisplayText>
          <DisplayText>I BUILD.</DisplayText>
        </h1>
        <p>DIFFERENT IDEAS. DIFFERENT CHALLENGES.<br />ALWAYS BUILDING SOMETHING.</p>
      </div>
      <div className="work-row">
        <span>{String(projects.length).padStart(2, '0')} / PROJECTS</span>
        <span aria-hidden="true">SCROLL TO EXPLORE
          <svg viewBox="0 0 20 24" fill="currentColor" aria-hidden="true">
            <path d="M8 0h4v16l5-5 3 3-10 10L0 14l3-3 5 5Z" />
          </svg>
        </span>
      </div>
    </header>
  )
}

function WorkClosing() {
  return (
    <div className="work-closing-backdrop">
      <section className="project-chapter work-closing">
        <div className="work-row">
          <span>ALWAYS BUILDING.</span>
          <span>WHAT'S NEXT?</span>
        </div>
        <h2>
          <a href="#/contact" aria-label="Your idea. My next project. Let's talk.">
            <span className="work-closing-title">
              <DisplayText lineWidth={628}>YOUR IDEA.</DisplayText>
              <DisplayText lineWidth={628}>MY NEXT</DisplayText>
              <DisplayText lineWidth={628}>PROJECT.</DisplayText>
            </span>
            <span className="work-closing-action">
              LET'S TALK.
              <svg aria-hidden="true" viewBox="0 0 200 96" fill="currentColor">
                <path d="M0 33H137L103 0H151L200 48L151 96H103L137 63H0Z" />
              </svg>
            </span>
          </a>
        </h2>
        <div className="work-row">
          <span>VADODARA, INDIA</span>
          <span>OPEN FOR CONVERSATIONS.</span>
        </div>
      </section>
    </div>
  )
}

export default function WorkPage() {
  if (Preview) {
    return (
      <main className="work-preview" tabIndex={-1}>
        <div className="work"><WorkOpening /></div>
        <Preview names={projects.map(project => project.name)} />
      </main>
    )
  }

  return (
    <main className="work-exhibition" tabIndex={-1}>
      <div className="work"><WorkOpening /></div>
      <HireSwipe />
      <FitVerse />
      <TaskFlow />
      <WorkClosing />
    </main>
  )
}
