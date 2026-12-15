import { useEffect, useRef } from 'react'

const config = {
  background: '#888888',
  color: '#111111',
  spacing: 24,
  amplitude: 24, // Horizontal offset on either side of the centre
  segmentHeight: 192,
  thickness: 0.85,
  subdivisions: 16,
  radius: 145,
  spring: 155,
  damping: 15,
}

export default function InteractiveBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: false })
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const { spacing, amplitude, segmentHeight, subdivisions, radius } = config
    const step = segmentHeight / subdivisions
    const limit = spacing * 0.46
    const active = new Set()
    let lines = []
    let width, height, density, origin, firstRow
    let frame = 0
    let lastTime = 0
    let pointer = null

    function draw() {
      ctx.fillStyle = config.background
      ctx.fillRect(0, -origin, width, height)
      ctx.strokeStyle = config.color
      ctx.lineWidth = config.thickness
      ctx.beginPath()
      for (const line of lines) {
        ctx.moveTo(line[0].x + line[0].offset, line[0].y)
        for (let i = 1; i < line.length; i++) {
          const point = line[i]
          ctx.lineTo(point.x + point.offset, point.y)
        }
      }
      ctx.stroke()
    }

    function resize(event) {
      const ratio = window.devicePixelRatio || 1
      // ResizeObserver handles CSS box changes. Toolbar-only window events
      // need no layout read when the backing density is unchanged.
      if (event?.type === 'resize' && density === ratio && width === window.innerWidth) return
      const box = canvas.getBoundingClientRect()
      const offset = -parseFloat(getComputedStyle(canvas).top)
      if (event?.type !== 'change' && width === window.innerWidth && height === box.height &&
          density === ratio && origin === offset) return
      cancelAnimationFrame(frame)
      frame = 0
      pointer = null
      active.clear()
      width = window.innerWidth
      height = box.height
      density = ratio
      origin = offset
      firstRow = Math.floor(-origin / step)
      canvas.width = Math.ceil(width * density)
      canvas.height = Math.ceil(height * density)
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      ctx.translate(0, origin)

      lines = []
      const margin = amplitude + spacing * 2
      for (let x = -margin; x <= width + margin; x += spacing) {
        const line = []
        for (let i = firstRow; i <= Math.ceil((height - origin) / step) + 1; i++) {
          // Every bend lands exactly on a sample, including after resizing.
          const phase = (Math.abs(i) % (2 * subdivisions)) / subdivisions
          const shift = amplitude * (1 - 2 * Math.abs(phase - 1))
          line.push({ x: x + shift, y: i * step, offset: 0, velocity: 0 })
        }
        lines.push(line)
      }
      draw()
    }

    function animate(time) {
      frame = 0
      if (density !== window.devicePixelRatio) return resize()
      let remaining = Math.min(0.05, (time - lastTime) / 1000)
      lastTime = time
      while (remaining > 0) {
        const dt = Math.min(remaining, 1 / 120)
        remaining -= dt
        for (const p of active) {
          p.velocity -= (config.spring * p.offset + config.damping * p.velocity) * dt
          p.offset += p.velocity * dt
          if (Math.abs(p.offset) > limit) {
            p.offset = Math.sign(p.offset) * limit
            p.velocity = 0
          }
          if (Math.abs(p.offset) < 0.01 && Math.abs(p.velocity) < 0.1) {
            p.offset = p.velocity = 0
            active.delete(p)
          }
        }
      }
      draw()
      if (active.size) frame = requestAnimationFrame(animate)
    }

    function move(event) {
      if (motion.matches || event.pointerType === 'touch') return
      const { clientX: x, clientY: y, timeStamp: time } = event
      const previous = pointer
      pointer = { x, y, time }
      if (!previous) return

      const dx = x - previous.x
      const dy = y - previous.y
      const distance = Math.hypot(dx, dy)
      if (!distance) return
      const speed = distance / Math.max(1, time - previous.time)
      const force = (2 + Math.min(speed, 3)) * Math.min(distance, radius / 2)
      const first = Math.max(0, Math.ceil((y - radius) / step) - firstRow)
      for (const line of lines) {
        const last = Math.min(line.length - 1, Math.floor((y + radius) / step) - firstRow)
        for (let i = first; i <= last; i++) {
          const p = line[i]
          const delta = p.x - x
          const weight = 1 - (delta ** 2 + (p.y - y) ** 2) / radius ** 2
          if (weight <= 0) continue
          // Vertical passes push the lines outward on both sides.
          const direction = (dx + Math.abs(dy) * delta * 2 / radius) / distance
          p.velocity += direction * force * weight ** 2
          active.add(p)
        }
      }
      if (active.size && !frame) {
        lastTime = performance.now()
        frame = requestAnimationFrame(animate)
      }
    }

    function resetPointer() {
      pointer = null
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('blur', resetPointer)
    document.documentElement.addEventListener('pointerleave', resetPointer)
    motion.addEventListener('change', resize)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('blur', resetPointer)
      document.documentElement.removeEventListener('pointerleave', resetPointer)
      motion.removeEventListener('change', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -1,
      }}
    />
  )
}
