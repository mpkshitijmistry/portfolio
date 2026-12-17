import DisplayText from './DisplayText.jsx'
import HireSwipe from './work/HireSwipe.jsx'
import FitVerse from './work/FitVerse.jsx'
import TaskFlow from './work/TaskFlow.jsx'
import '../styles/WorkPage.css'

const projects = ['HireSwipe', 'FitVerse', 'TaskFlow']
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

export default function WorkPage() {
  if (Preview) {
    return (
      <main className="work-preview" tabIndex={-1}>
        <div className="work"><WorkOpening /></div>
        <Preview names={projects} />
      </main>
    )
  }

  return (
    <main className="work-exhibition" tabIndex={-1}>
      <div className="work"><WorkOpening /></div>
      <HireSwipe />
      <FitVerse />
      <TaskFlow />
    </main>
  )
}
