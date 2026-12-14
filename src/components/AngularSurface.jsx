import { useLayoutEffect, useRef } from 'react'
import '../styles/AngularSurface.css'

// Percent coordinates along the left edge, from top to bottom.
const edge = [[23, 0], [0, 42], [16, 58], [3, 100]]
const hold = [0.35, 0.65]

function sheetPosition(progress, [start, end], depth, width) {
  const from = 101
  const covered = -depth - 1
  const leaving = 101 - width
  const to = -width - depth - 1
  if (progress < start) return from + (covered - from) * progress / start
  if (end === 1) return covered
  if (progress < end) return covered + (leaving - covered) * (progress - start) / (end - start)
  return leaving + (to - leaving) * (progress - end) / (1 - end)
}

export default function AngularSurface({
  children, points = edge, interval = hold, reverse = false, className = '', onProgress, dark = false,
}) {
  const region = useRef(null)
  const mask = useRef(null)

  useLayoutEffect(() => {
    const track = region.current
    const layer = mask.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const depth = Math.max(...points.map(([x]) => x))
    const width = 135 + depth
    const polygon = [...points, ...points.map(([x, y]) => [x + width, y]).reverse()]
    const label = dark && document.querySelector('.vinyl-player__mute')
    let top, distance, frame, previous

    // Project the same polygon into the fixed label's local coordinates.
    function contrast(vertices) {
      if (!label || label.parentElement.dataset.expanded !== 'true') return
      const box = layer.getBoundingClientRect()
      const button = label.getBoundingClientRect()
      const local = vertices.map(([x, y]) =>
        `${box.left - button.left + box.width * x / 100}px ${box.top - button.top + box.height * y / 100}px`)
      label.style.setProperty('--black-clip', `polygon(${local.join(',')})`)
    }

    function draw(scrolling = false) {
      frame = 0
      if (!distance) {
        contrast([[0, 0], [100, 0], [100, 100], [0, 100]])
        return
      }
      const progress = Math.min(1, Math.max(0, (window.scrollY - top) / distance))
      if (previous === progress) return
      const advancing = scrolling && progress > previous
      previous = progress
      const offset = sheetPosition(progress, interval, depth, width)
      const vertices = polygon.map(([x, y]) => {
        const position = x + offset
        return [reverse ? 100 - position : position, y]
      })
      contrast(vertices)
      layer.style.clipPath = `polygon(${vertices.map(([x, y]) => `${x}% ${y}%`).join(',')})`
      onProgress?.(track, progress, advancing)
    }

    function schedule() {
      if (!frame && (distance > 0 || label)) frame = requestAnimationFrame(() => draw(true))
    }

    function measure() {
      cancelAnimationFrame(frame)
      frame = 0
      previous = undefined
      top = track.getBoundingClientRect().top + window.scrollY
      distance = motion.matches ? 0 : track.offsetHeight - layer.offsetHeight
      if (!distance) layer.style.removeProperty('clip-path')
      draw()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(track.parentElement)
    const expansion = new MutationObserver(measure)
    if (label) {
      observer.observe(label)
      expansion.observe(label.parentElement, { attributes: true, attributeFilter: ['data-expanded'] })
      label.parentElement.addEventListener('transitionend', measure)
    }
    measure()
    motion.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      observer.disconnect()
      expansion.disconnect()
      if (label) {
        label.parentElement.removeEventListener('transitionend', measure)
        label.style.removeProperty('--black-clip')
      }
      motion.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
    }
  }, [points, interval, reverse, onProgress, dark])

  return (
    <section className={`angular ${className}`} ref={region}>
      <div className="angular-stage">
        {children(false)}
        <div className="angular-mask" aria-hidden="true" ref={mask}>
          {children(true)}
        </div>
      </div>
    </section>
  )
}
