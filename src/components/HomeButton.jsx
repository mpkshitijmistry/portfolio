import DisplayText from './DisplayText.jsx'
import { touchFeedback } from './touchFeedback.js'
import '../styles/HomeButton.css'

function goHome(event) {
  const button = event.currentTarget
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !button.animate) {
    location.hash = '/'
    return
  }

  const route = location.hash
  const exit = button.animate(
    [{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 100% 0 0)' }],
    { duration: 130, easing: 'cubic-bezier(.76, 0, .18, 1)' },
  )
  exit.onfinish = () => {
    if (button.isConnected && location.hash === route) location.hash = '/'
  }
}

export default function HomeButton() {
  return (
    <button type="button" id="home-button" aria-label="HOME" {...touchFeedback} onClick={goHome}>
      <DisplayText>HOME</DisplayText>
    </button>
  )
}
