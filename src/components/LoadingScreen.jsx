import { useLayoutEffect, useRef, useState } from 'react'
import '../styles/LoadingScreen.css'

const duration = 2500
const ease = t => t * t * (3 - 2 * t)

// Horizontal position and two edge profiles, in viewport percentages.
const edge = [
  [0, 3, -5],
  [17, -11, -15],
  [42, 8, 3],
  [69, -6, -10],
  [88, 14, 9],
  [100, 1, -2],
]

function shutterShape(progress) {
  const span = 4 * progress * (1 - progress)
  const points = edge.map(([x, start, end]) => {
    const offset = start + (end - start) * progress
    return x + '% ' + (100 * (1 - progress) + span * offset) + '%'
  })
  return 'polygon(0 0,' + points.join(',') + ',100% 0)'
}

export default function LoadingScreen({ children }) {
  const overlay = useRef(null)
  const shutter = useRef(null)
  const percentage = useRef(null)
  const [finished, setFinished] = useState(false)

  useLayoutEffect(() => {
    if (finished) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const start = performance.now()
    let frame
    let count = 0

    function tick(now) {
      const ready = document.readyState === 'complete'
      const elapsed = Math.max(0, now - start)
      const progress = motion.matches
        ? Number(ready)
        : Math.min(ease(Math.min(1, elapsed / duration)), ready ? 1 : 0.99)

      shutter.current.style.clipPath = shutterShape(progress)
      const next = Math.floor(progress * 100)
      if (next !== count) {
        count = next
        percentage.current.textContent = count + '%'
      }
      if (progress === 1) {
        if (motion.matches) {
          setFinished(true)
        } else {
          overlay.current.classList.add('loader--exiting')
        }
        return
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [finished])

  if (finished) return children

  return (
    <div
      className="loader"
      ref={overlay}
      onPointerMove={event => event.stopPropagation()}
    >
      <div className="loader__shutter" ref={shutter} />
      <span>Loading</span>
      <svg
        className="loader__name"
        onAnimationEnd={() => setFinished(true)}
        viewBox="-14.375 0 400 164" role="img" aria-label="KNOK KNOK!">
        {[0, 84].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M0 0H25V30L44 0H73L46 38L74 80H43L25 49V80H0Z" />
            <path transform="translate(78)" d="M0 0H25L50 39V0H74V80H49L24 41V80H0Z" />
            <path transform="translate(156)" fillRule="evenodd"
              d="M39 0Q78 0 78 40T39 80T0 40T39 0ZM39 21Q26 21 26 40T39 59T52 40T39 21Z" />
            <path transform="translate(238)" d="M0 0H25V30L44 0H73L46 38L74 80H43L25 49V80H0Z" />
          </g>
        ))}
        <path transform="translate(320) scale(2.05)"
          d="M0 0H25V31L22 54H3L0 31Z M0 59H25V80H0Z" />
      </svg>
      <span ref={percentage}>0%</span>
    </div>
  )
}
