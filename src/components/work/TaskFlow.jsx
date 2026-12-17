import DisplayText from '../DisplayText.jsx'
import ProjectChapter, { Visual } from './ProjectChapter.jsx'
import '../../styles/TaskFlow.css'

const project = {
  number: '03',
  name: 'TASKFLOW.',
  category: 'PRODUCTIVITY / TASK MANAGEMENT',
  status: 'FUNCTIONAL PROTOTYPE / SKILLS ASSESSMENT',
  surface: '#888888',
  foreground: '#080808',
}

const features = [
  ['TASK MANAGEMENT', 'Create, edit, complete, reopen and delete tasks.'],
  ['PROJECT ORGANISATION', 'Organise tasks across individual projects.'],
  ['PRIORITIES & DEADLINES', 'Manage priority levels, due dates and overdue indicators.'],
  ['SEARCH, FILTER & SORT', 'Find tasks using search, filters and sorting options.'],
  ['PROGRESS TRACKING', 'Monitor task counts and completion statuses.'],
  ['LIGHT & DARK MODES', 'Switch between interface themes.'],
  ['LOCAL DATA PERSISTENCE', 'Retain tasks, projects and theme preferences in browser storage.'],
  ['RESPONSIVE INTERFACE', 'Adapt the workspace to desktop and mobile screen sizes.'],
]

function Capture({ file, alt, children }) {
  const mobile = file.startsWith('mobile')
  return (
    <figure>
      <Visual asset={{
        src: `/images/work/taskflow/taskflow-${file}.webp`,
        width: mobile ? 390 : 1440,
        height: mobile ? 844 : 900,
        alt,
      }} />
      <figcaption>{children}</figcaption>
    </figure>
  )
}

export default function TaskFlow() {
  return (
    <div className="taskflow-backdrop">
      <ProjectChapter className="taskflow" project={project}>
        <Capture file="hero" alt="Eight sample tasks grouped in one list with project navigation, filters and due dates.">
          ALL TASKS / DESKTOP
        </Capture>
        <section>
          <h3>01 / THE IDEA.</h3>
          <div className="taskflow-split">
            <h4 className="taskflow-motto" aria-label="Less chaos. More focus.">
              <DisplayText>LESS CHAOS.</DisplayText>
              <DisplayText>MORE FOCUS.</DisplayText>
            </h4>
            <div className="taskflow-copy">
              <p>A growing list of tasks can quickly become another thing to manage.</p>
              <p>TaskFlow brings projects, priorities and deadlines into a single workspace, making it easier to see what needs attention and what can wait.</p>
            </div>
          </div>
        </section>
        <section>
          <h3>02 / THE BUILD.</h3>
          <div className="taskflow-pair">
            <p>Built with HTML, CSS and vanilla JavaScript, TaskFlow explores how much functionality can live inside a lightweight browser application.</p>
            <p>Tasks, projects and preferences are stored locally, keeping the experience independent of accounts and server infrastructure.</p>
          </div>
          <div className="taskflow-pair">
            <Capture file="detail-01" alt="Editing the poster grid task with fields for project, due date, priority and status.">EDIT TASK</Capture>
            <Capture file="detail-02" alt="Dark desktop dashboard filtered to three tasks due today.">TODAY / DARK MODE</Capture>
          </div>
        </section>
        <section>
          <h3>03 / KEY FEATURES.</h3>
          <ol className="taskflow-features">
            {features.map(([title, description], index) => (
              <li key={title}>
                <strong>0{index + 1} — {title}</strong>
                <span>{description}</span>
              </li>
            ))}
          </ol>
        </section>
        <div className="taskflow-split">
          <section>
            <h3>04 / MOBILE EXPERIENCE.</h3>
            <div className="taskflow-phones">
              <Capture file="mobile-01" alt="Dark mobile task list with stacked filters and priority labels.">TASK LIST</Capture>
              <Capture file="mobile-02" alt="Open navigation drawer showing task views and project counts.">NAVIGATION</Capture>
            </div>
          </section>
          <section>
            <h3>05 / THE TOOLKIT.</h3>
            <ul className="taskflow-tools">
              {['HTML5', 'CSS3', 'JAVASCRIPT', 'DOM API', 'LOCALSTORAGE'].map(tool => <li key={tool}>{tool}</li>)}
            </ul>
          </section>
        </div>
        <footer>
          <p>Developed as a company skills assessment. The application stores data locally in the browser.</p>
          <strong>FUNCTIONAL SINGLE-USER PROTOTYPE</strong>
        </footer>
        <div className="taskflow-end"><span>03 / 03</span><span>END OF SELECTED PROJECTS.</span></div>
      </ProjectChapter>
    </div>
  )
}
