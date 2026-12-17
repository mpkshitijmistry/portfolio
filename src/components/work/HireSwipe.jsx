import DisplayText from '../DisplayText.jsx'
import ProjectChapter, { Visual } from './ProjectChapter.jsx'
import '../../styles/HireSwipe.css'

function screenshot(file, alt, mobile = false) {
  return {
    src: `/images/work/hireswipe/hireswipe-${file}.webp`,
    width: mobile ? 390 : 1440,
    height: mobile ? 844 : 900,
    alt,
  }
}

const project = {
  number: '01',
  name: 'HireSwipe.',
  category: 'Recruitment platform / Web application',
  status: 'In development',
  surface: '#080808',
  foreground: '#eee9df',
  primary: screenshot('hero', 'HireSwipe landing page with a sample job and the Pass and Apply actions.'),
  links: [{
    label: 'VIEW GITHUB REPOSITORY',
    href: 'https://github.com/manavcodes656-hue/HireSwipe',
    verified: true,
  }],
}

const features = [
  'Swipe-based job and candidate discovery.',
  'Dedicated job seeker and recruiter workspaces.',
  'Profile and resume management.',
  'Job posting and application tracking.',
  'Candidate shortlisting.',
  'Messaging and interview scheduling interfaces.',
]

export default function HireSwipe() {
  return (
    <ProjectChapter project={project} className="hireswipe">
      <section className="hire-section">
        <h3>01 / THE IDEA.</h3>
        <div className="hire-story">
          <h4 aria-label="Finding the right fit.">
            <DisplayText>FINDING THE</DisplayText>
            <DisplayText>RIGHT FIT.</DisplayText>
          </h4>
          <div>
            <p>HireSwipe explores a more intuitive approach to recruitment, bringing job seekers and recruiters together through a familiar swipe-based discovery experience.</p>
            <p><strong>One opportunity. One candidate. One decision at a time.</strong></p>
          </div>
        </div>
      </section>
      <section className="hire-section">
        <h3>02 / THE BUILD.</h3>
        <div className="hire-story">
          <h4 aria-label="Two perspectives. One platform.">
            <DisplayText>TWO PERSPECTIVES.</DisplayText>
            <DisplayText>ONE PLATFORM.</DisplayText>
          </h4>
          <div>
            <p>HireSwipe is designed around two dedicated workspaces. Job seekers can explore opportunities and manage their profiles, while recruiters can discover candidates, manage openings and track applications.</p>
            <p>The project explores how discovery, communication and recruitment management can come together within a connected experience.</p>
          </div>
        </div>
        <div className="hire-discovery">
          <Visual asset={screenshot('detail-01', 'Recruiter reviewing a sample candidate’s experience and skills before shortlisting.')} />
          <Visual asset={screenshot('detail-02', 'Job seeker comparing a role’s qualifications, location and salary.')} />
        </div>
        <div className="hire-listing">
          <Visual asset={screenshot('detail-03', 'Create new job listing form with role, compensation, location and opening details.')} />
        </div>
        <ul className="hire-features">
          {features.map(feature => <li key={feature}>{feature}</li>)}
        </ul>
      </section>
      <section className="hire-section">
        <h3>03 / MOBILE EXPERIENCE.</h3>
        <div className="hire-mobile">
          <Visual asset={screenshot('mobile-01', 'Mobile job discovery with a work mode filter and sample opening.', true)} />
          <Visual asset={screenshot('mobile-02', 'Mobile sign-in with job seeker and company role selection.', true)} />
        </div>
      </section>
      <section className="hire-section">
        <h3>04 / THE TOOLKIT.</h3>
        <ul className="hire-tools">
          {['ANGULAR', 'TYPESCRIPT', 'HTML', 'CSS', 'RXJS', 'SUPABASE', 'POSTGRESQL', 'NODE.JS', 'EXPRESS']
            .map(tool => <li key={tool}>{tool}</li>)}
        </ul>
        <div className="hire-note">
          <p>Interface previews are from a demonstration build using sample data. The project remains in development.</p>
          <p>The current repository contains additional backend integration that has not been fully verified in production.</p>
        </div>
      </section>
    </ProjectChapter>
  )
}
