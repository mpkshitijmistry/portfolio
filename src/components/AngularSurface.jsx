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
  // Both edges are offstage throughout the hold. Keep one fully covered
  // polygon while the type moves, then resume at the original exit edge.
  if (progress <= end) return covered
  return leaving + (to - leaving) * (progress - end) / (1 - end)
}

export default function AngularSurface({
  children, points = edge, interval = hold, reverse = false, className = '', bindMotion, dark = false,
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
    const move = bindMotion?.(track)
    let top, distance, frame, previous, lastOffset

    // Project the same polygon into the fixed label's local coordinates.
    function contrast(vertices) {
      if (!label || label.parentElement.dataset.expanded !== 'true') return
      const box = layer.getBoundingClientRect()
      const button = label.getBoundingClientRect()
      const local = vertices.map(([x, y]) =>
        `${box.left - button.left + box.width * x / 100}px ${box.top - button.top + box.height * y / 100}px`)
      label.style.setProperty('--black-clip', `polygon(${local.join(',')})`)
    }

    function draw(scrolling = false, refresh = false) {
      frame = 0
      if (!distance) {
        if (refresh) move?.(0, false)
        contrast([[0, 0], [100, 0], [100, 100], [0, 100]])
        return
      }
      const progress = Math.min(1, Math.max(0, (window.scrollY - top) / distance))
      if (!refresh && previous === progress) return
      const advancing = scrolling && progress > previous
      previous = progress
      const offset = sheetPosition(progress, interval, depth, width)
      if (refresh || offset !== lastOffset) {
        lastOffset = offset
        const vertices = polygon.map(([x, y]) => {
          const position = x + offset
          return [reverse ? 100 - position : position, y]
        })
        contrast(vertices)
        layer.style.clipPath = `polygon(${vertices.map(([x, y]) => `${x}% ${y}%`).join(',')})`
      }
      move?.(progress, advancing)
    }

    function schedule() {
      if (frame || (!distance && !label)) return
      if (distance && ((previous === 0 && window.scrollY <= top) ||
          (previous === 1 && window.scrollY >= top + distance))) return
      frame = requestAnimationFrame(() => draw(true))
    }

    function measure() {
      const pendingScroll = Boolean(frame)
      cancelAnimationFrame(frame)
      frame = 0
      const box = track.getBoundingClientRect()
      top = box.top + window.scrollY
      distance = motion.matches ? 0 : box.height - layer.getBoundingClientRect().height
      if (!distance) layer.style.removeProperty('clip-path')
      // A resize can coincide with the final scroll frame of the forward loop.
      // Refresh the mask even at unchanged progress, preserving scroll direction.
      draw(pendingScroll, true)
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
      move?.(0, false)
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
  }, [points, interval, reverse, bindMotion, dark])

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
