import DisplayText from '../DisplayText.jsx'
import '../../styles/ProjectChapter.css'

export function Visual({ asset }) {
  const { src, width, height, alt, srcSet, sizes } = asset
  return <img src={src} width={width} height={height} alt={alt}
    srcSet={srcSet} sizes={sizes} loading="lazy" decoding="async" />
}

function ProjectInformation({ project }) {
  const { overview, purpose, implementation, technologies, links = [] } = project
  const sections = [
    ['Overview', overview],
    ['Purpose', purpose],
    ['Implementation', implementation],
    ['Technologies', technologies?.join(', ')],
  ].filter(([, value]) => value)
  const destinations = links.filter(({ label, href, verified }) =>
    verified && label && URL.canParse(href) && new URL(href).protocol === 'https:')
  if (!sections.length && !destinations.length) return null

  return (
    <div className="chapter-info">
      {sections.map(([label, copy]) => (
        <div key={label}><h3>{label}</h3><p>{copy}</p></div>
      ))}
      {destinations.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
          {label}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 21L20 4M4 4H20V20" />
          </svg>
        </a>
      ))}
    </div>
  )
}

export default function ProjectChapter({ project, children, className }) {
  const { number, name, category, status, primary, supporting, layout,
    surface, foreground, textSurface } = project
  return (
    <section id={className} tabIndex={className ? -1 : undefined} aria-label={name}
      className={className ? `project-chapter ${className}` : 'project-chapter'} style={{
      backgroundColor: surface,
      color: foreground,
      '--chapter-text': textSurface,
      '--desktop-columns': layout?.desktopColumns,
      '--mobile-columns': layout?.mobileColumns,
    }}>
      <div className="chapter-meta">
        <span>{[number, category].filter(Boolean).join(' / ')}</span>
        {status && <span>{status}</span>}
      </div>
      <h2 aria-label={name}><DisplayText>{name.toUpperCase()}</DisplayText></h2>
      {primary && <Visual asset={primary} />}
      {children}
      <ProjectInformation project={project} />
      {supporting?.length > 0 && (
        <div className="chapter-gallery">
          {supporting.map(asset => <Visual key={asset.src} asset={asset} />)}
        </div>
      )}
    </section>
  )
}
