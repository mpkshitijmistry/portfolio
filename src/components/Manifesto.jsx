import AngularSurface from './AngularSurface.jsx'
import DisplayText from './DisplayText.jsx'
import '../styles/Manifesto.css'

const lines = ['NOT JUST', 'A DEVELOPER.', 'A CURIOUS', 'MIND.']
const interval = [0.21, 0.75]
const phrase = 'BUILD — EXPERIMENT — LEARN — REPEAT —'

function bindStory(track) {
  // Move the two copies together without invalidating inherited styles on every glyph.
  const words = track.querySelectorAll('.manifesto')
  const marquees = track.querySelectorAll('.marquee')
  const strips = track.querySelectorAll('.marquee-track')
  let lastLift = 0
  let lastTravel = 0
  let active = false
  return progress => {
    // Prepare the wide strips before they enter, then release their layers.
    const approaching = progress > interval[0] && progress < 1
    if (active !== approaching) {
      active = approaching
      track.toggleAttribute('data-marquee-active', active)
    }
    const lift = Math.min(1, Math.max(0, (progress - 0.31) / 0.23))
    const travel = Math.max(0, (progress - 0.5) / 0.5)
    if (lift !== lastLift) {
      lastLift = lift
      for (const word of words) word.style.transform = lift ? `translateY(${-100 * lift}%)` : ''
      for (const marquee of marquees) marquee.style.transform = lift ? `translateY(${100 - 100 * lift}%)` : ''
    }
    if (travel !== lastTravel) {
      lastTravel = travel
      for (const strip of strips) strip.style.transform = travel ? `translateX(${-50 * travel}%)` : ''
    }
  }
}

function Marquee() {
  return (
    <div className="marquee" role="img" aria-label={phrase}>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map(index => (
          <DisplayText key={index} accentFrom={8} accentTo={18}>{phrase + ' '}</DisplayText>
        ))}
      </div>
    </div>
  )
}

function revealFocusedLink({ currentTarget }) {
  if (currentTarget.matches(':focus-visible') && currentTarget.getBoundingClientRect().top < 0) {
    currentTarget.closest('.story').scrollIntoView({ block: 'start' })
  }
}

function Composition({ copy }) {
  const Heading = copy ? 'div' : 'h2'
  const Action = copy ? 'span' : 'a'
  return (
    <div className="manifesto">
      <p>A LITTLE ABOUT THE MIND BEHIND THE SCREEN.</p>
      <Heading className="manifesto-title" aria-label={copy ? undefined : lines.join(' ')}>
        {lines.map(line => <DisplayText key={line} lineWidth={785}>{line}</DisplayText>)}
      </Heading>
      <div className="manifesto-end">
        <p>Technology is just one part of the story.</p>
        <Action className="manifesto-link" href={copy ? undefined : '#/me'}
          onFocus={copy ? undefined : revealFocusedLink}>
          MORE ABOUT ME
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 21L21 3M4 3H21V20" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        </Action>
      </div>
    </div>
  )
}

export default function Manifesto() {
  return (
    <AngularSurface className="story" interval={interval} bindMotion={bindStory} dark>
      {copy => <><Composition copy={copy} /><Marquee /></>}
    </AngularSurface>
  )
}
