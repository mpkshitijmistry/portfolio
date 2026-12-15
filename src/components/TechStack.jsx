import { useLayoutEffect, useRef } from 'react'
import '../styles/TechStack.css'

const tools = [
  { id: 'html', name: 'HTML', area: 'html', hover: 'light', logo: 'html5.svg' },
  { id: 'css', name: 'CSS', area: 'css', hover: 'brick', logo: 'css.svg' },
  { id: 'javascript', name: 'JavaScript', area: 'js', hover: 'light', logo: 'javascript.svg' },
  { id: 'vite', name: 'Vite', area: 'vite', hover: 'brick', logo: 'vite.svg' },
  { id: 'python', name: 'Python', area: 'py', hover: 'light', logo: 'python.svg' },
  { id: 'react', name: 'React', area: 'react', hover: 'brick', logo: 'react.svg' },
  { id: 'power-bi', name: 'Power BI', area: 'bi', hover: 'brick', logo: 'power-bi.svg' },
  { id: 'excel', name: 'Microsoft Excel', area: 'excel', hover: 'light', logo: 'microsoft-excel.svg' },
  { id: 'n8n', name: 'n8n', area: 'flow', hover: 'brick', logo: 'n8n.svg' },
  { id: 'mysql', name: 'MySQL', area: 'sql', hover: 'light', logo: 'mysql.svg' },
  { id: 'mongodb', name: 'MongoDB', area: 'mongo', hover: 'light', logo: 'mongodb.svg' },
  { id: 'figma', name: 'Figma', area: 'figma', hover: 'brick', logo: 'figma.svg' },
  { id: 'node', name: 'Node.js', area: 'node', hover: 'brick', logo: 'node-js.svg' },
  { id: 'git', name: 'Git', area: 'git', hover: 'brick', logo: 'git.svg' },
  { id: 'github', name: 'GitHub', area: 'hub', hover: 'light', logo: 'github.svg' },
]

function ToolkitTitle({ decorative }) {
  const Title = decorative ? 'div' : 'h2'
  return (
    <Title className="toolkit-title" id={decorative ? undefined : 'toolkit-title'} aria-label="MY TOOLKIT.">
      <svg viewBox="0 0 695 80" fillRule="evenodd" aria-hidden="true">
        <path d="M0 0H34L46 39L58 0H92V80H68V39L55 80H37L24 39V80H0Z" />
        <path d="M96 0H123L133 25L143 0H168L145 48V80H120V48Z" />
        <path d="M200 0H266V22H246V80H220V22H200Z" />
        {[268, 350].map(x => (
          <path key={x} transform={`translate(${x})`}
            d="M39 0Q78 0 78 40T39 80T0 40T39 0ZM39 21Q26 21 26 40T39 59T52 40T39 21Z" />
        ))}
        <path d="M432 0H457V58H489V80H432Z" />
        <path d="M493 0H518V30L537 0H566L539 38L567 80H536L518 49V80H493Z" />
        <path d="M571 0H596V80H571Z M600 0H666V22H646V80H620V22H600Z M670 56H695V80H670Z" />
      </svg>
    </Title>
  )
}

export default function TechStack({ decorative = false }) {
  const section = useRef(null)

  useLayoutEffect(() => {
    if (decorative || !window.IntersectionObserver) return
    const container = section.current
    container.classList.add('observing')
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('visible')
        observer.unobserve(target)
      }
    })
    container.querySelectorAll('h2, p, li').forEach(item => observer.observe(item))
    return () => {
      observer.disconnect()
      container.classList.remove('observing')
    }
  }, [decorative])

  return (
    <section className="toolkit" ref={section} aria-labelledby={decorative ? undefined : 'toolkit-title'}>
      <ToolkitTitle decorative={decorative} />
      <p>THE TOOLS I BUILD, EXPERIMENT AND LEARN WITH.</p>
      <ul>
        {tools.map(({ id, name, area, hover, logo }, index) => (
          <li key={id} data-hover={hover} style={{ gridArea: area, '--order': index % 4 }}>
            <span aria-hidden="true" style={{ '--logo': `url("/images/toolkit/${logo}")` }} />
            {name}
          </li>
        ))}
      </ul>
      <p>ALWAYS LEARNING MORE.</p>
    </section>
  )
}
