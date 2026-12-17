import ProjectChapter from './ProjectChapter.jsx'
import '../../styles/WorkPreview.css'

const treatments = {
  HireSwipe: { surface: '#080808', foreground: '#eee9df' },
  FitVerse: { surface: '#b84a39', foreground: '#eee9df', textSurface: '#080808' },
  TaskFlow: { surface: '#888888', foreground: '#080808' },
}

function PreviewFrame() {
  return <div className="preview-frame" aria-hidden="true">DEVELOPMENT ONLY / VISUAL PLACEHOLDER</div>
}

export default function WorkPreview({ names }) {
  return names.map((name, index) => (
    <div key={name} style={{ backgroundColor: treatments[names[index - 1]]?.surface }}>
      <ProjectChapter project={{
        name,
        number: String(index + 1).padStart(2, '0'),
        ...treatments[name],
        layout: { desktopColumns: 2, mobileColumns: 1 },
      }}>
        <PreviewFrame />
      </ProjectChapter>
    </div>
  ))
}
