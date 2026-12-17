import DisplayText from '../DisplayText.jsx'
import ProjectChapter from './ProjectChapter.jsx'
import '../../styles/FitVerse.css'

const project = {
  number: '02',
  name: 'FITVERSE.',
  category: 'FITNESS & WELLNESS',
  status: 'IN DEVELOPMENT',
  surface: '#b84a39',
  foreground: '#eee9df',
  textSurface: '#080808',
}

const vision = ['CALORIE TRACKING', 'SLEEP TRACKING', 'STEP TRACKING', 'AI ASSISTANCE']

export default function FitVerse() {
  return (
    <div className="fitverse-backdrop">
      <ProjectChapter project={project} className="fitverse">
        <div className="fitverse-intro">
          <p className="fitverse-motto">
            <span>MOVE BETTER. LIVE BETTER.</span>
            <DisplayText>MOVE BETTER.</DisplayText>
            <DisplayText>LIVE BETTER.</DisplayText>
          </p>
          <div className="fitverse-idea">
            <h3>01 / THE IDEA.</h3>
            <p>FitVerse is a digital fitness and wellness project exploring a more connected approach to everyday health, activity and personal fitness goals.</p>
          </div>
        </div>
        <div className="fitverse-vision">
          <h3>02 / THE VISION.</h3>
          <ol aria-label="Planned capabilities">
            {vision.map((item, index) => (
              <li key={item}>
                <span>0{index + 1} —</span> {item}
              </li>
            ))}
          </ol>
        </div>
        <p className="fitverse-note">The features described represent the intended project direction. Project visuals and source code are not available for public display.</p>
      </ProjectChapter>
    </div>
  )
}
