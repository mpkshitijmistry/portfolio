import { useLayoutEffect, useRef } from 'react'
import DisplayText from './DisplayText.jsx'
import { projects } from './work/projects.js'
import '../styles/SelectedWork.css'

function openWork(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.altKey || event.shiftKey) return
  event.preventDefault()
  history.pushState(null, '', event.currentTarget.href)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export default function SelectedWork() {
  const section = useRef(null)
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = section.current
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('visible')
        observer.unobserve(target)
      }
    })
    root.classList.add('observing')
    for (const child of root.children) observer.observe(child)
    return () => {
      observer.disconnect()
      root.classList.remove('observing')
    }
  }, [])

  return (
    <section className="selected-work" ref={section} aria-labelledby="selected-title">
      <div className="selected-meta"><span>A LITTLE OF WHAT I DO.</span><span>2025 — 2026</span></div>
      <h2 id="selected-title" aria-label="Selected work.">
        <DisplayText>SELECTED</DisplayText>
        <DisplayText lineWidth={560}>WORK.</DisplayText>
      </h2>
      {projects.map(({ name, category, headline }, index) => (
        <a key={name} className="selected-row" href={`/work#${name.toLowerCase()}`} onClick={openWork}>
          <span className="selected-category">0{index + 1} / {category}</span>
          <span className="selected-name" role="img" aria-label={name + '.'}>
            <DisplayText>{name.toUpperCase() + '.'}</DisplayText>
          </span>
          <span className="selected-caption">{headline}</span>
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M2 0h30v30h-7V12L5 32l-5-5L20 7H2Z" />
          </svg>
        </a>
      ))}
      <a className="selected-explore" href="/work" onClick={openWork} aria-label="Explore my work.">
        <DisplayText>EXPLORE MY WORK.</DisplayText>
        <svg aria-hidden="true" viewBox="0 0 200 96" fill="currentColor">
          <path d="M0 33H137L103 0H151L200 48L151 96H103L137 63H0Z" />
        </svg>
      </a>
    </section>
  )
}
