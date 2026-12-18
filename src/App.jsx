import { bindTouchFeedback } from './components/touchFeedback.js'
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import WorkPage from './components/WorkPage.jsx'
import MePage from './components/MePage.jsx'
import FormalPage from './components/FormalPage.jsx'
import ContactPage from './components/ContactPage.jsx'
import HomeButton from './components/HomeButton.jsx'
import NavigationSidebar from './components/NavigationSidebar.jsx'
import VinylPlayer from './components/VinylPlayer.jsx'
import InteractiveBackground from './components/InteractiveBackground.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import HeroSection from './components/HeroSection.jsx'
import TechStack from './components/TechStack.jsx'
import Manifesto from './components/Manifesto.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import ContactClosing from './components/ContactClosing.jsx'
import { pages, pageHead, pagePath } from '../shared/seo.js'

function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    window.removeEventListener('hashchange', onChange)
    window.removeEventListener('popstate', onChange)
  }
}

const internalPages = { '/me': MePage, '/work': WorkPage, '/contact': ContactPage, '/formal': FormalPage }

function currentRoute() {
  const legacy = location.hash.slice(1)
  if (Object.hasOwn(pages, legacy)) return legacy
  const path = pagePath(location.pathname)
  return path === '/work' ? path + location.hash : path
}

function usePageMetadata() {
  const destination = useSyncExternalStore(subscribe, currentRoute)
  const [route, chapter] = destination.split('#')
  useLayoutEffect(() => {
    // Keep existing hash controls and bookmarks, but share the static page URL.
    if (location.hash === '#' + route) {
      history.replaceState(history.state, '', route + location.search)
    }
    const head = document.head
    if (document.title === pages[route].title) return
    const canonical = head.querySelector('link[rel="canonical"]')
    const origin = canonical ? new URL(canonical.href).origin : ''
    const image = head.querySelector('meta[property="og:image"]')?.content
    head.querySelectorAll('[data-km]').forEach(node => node.remove())
    head.insertAdjacentHTML('beforeend', pageHead(route, origin, image))
  }, [destination, route])
  return { route, chapter }
}

function positionKey() {
  return 'km-scroll:' + (window.navigation?.currentEntry?.key ?? 'reload')
}

function rememberPosition(event) {
  if (event.persisted) return
  // Recompute an aligned chapter from its new layout instead of saving stale pixels.
  const chapter = document.getElementById(location.hash.slice(1))
  if (chapter?.matches('.work-exhibition .project-chapter') &&
      Math.abs(chapter.getBoundingClientRect().top) < 1) return
  // The loader temporarily removes the document's scroll range on reload.
  const max = document.documentElement.scrollHeight - innerHeight
  const position = { url: location.href, top: Math.max(0, scrollY), end: max > 0 && scrollY >= max - 1 }
  try {
    sessionStorage.setItem(positionKey(), JSON.stringify(position))
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

function readPosition() {
  try {
    const key = positionKey()
    const saved = JSON.parse(sessionStorage.getItem(key))
    sessionStorage.removeItem(key)
    if (key === 'km-scroll:reload' && performance.getEntriesByType('navigation')[0]?.type !== 'reload') return
    if (saved?.url === location.href) return saved
  } catch {
    // Fall back to the requested destination.
  }
}

function openChapter(target) {
  // The chapter's own padding already clears HOME.
  target.focus({ preventScroll: true })
  const align = () => {
    const offset = target.getBoundingClientRect().top
    if (offset > 0 || offset <= -1) {
      window.scrollTo({ top: Math.ceil(offset + window.scrollY), behavior: 'instant' })
    }
  }
  align()

  // The opening track and earlier chapters can reflow on rotation. Only keep
  // the initial landing aligned until the visitor takes control of scrolling.
  const observer = new ResizeObserver(align)
  observer.observe(target.closest('main'))
  const input = new AbortController()
  function release() {
    observer.disconnect()
    input.abort()
  }
  for (const type of ['pointerdown', 'wheel', 'keydown', 'pagehide']) {
    window.addEventListener(type, release, { passive: true, capture: true, signal: input.signal })
  }
  return release
}

function Layout({ route, chapter }) {
  const Page = internalPages[route]
  const arrival = useRef()
  useLayoutEffect(bindTouchFeedback, [route])
  useLayoutEffect(() => {
    window.addEventListener('pagehide', rememberPosition)
    return () => window.removeEventListener('pagehide', rememberPosition)
  }, [])
  useLayoutEffect(() => {
    // Read storage once, even when StrictMode replays the mount effects.
    if (arrival.current === undefined) arrival.current = { route, chapter, saved: readPosition() }
    if (arrival.current?.route !== route || arrival.current.chapter !== chapter) arrival.current = null
    const saved = arrival.current?.saved
    if (saved) {
      window.scrollTo({ top: saved.end ? document.documentElement.scrollHeight : saved.top, behavior: 'instant' })
      return
    }
    if (arrival.current && route !== '/work') return
    const target = chapter ? document.getElementById(chapter) : null
    if (target?.matches('.work-exhibition .project-chapter')) return openChapter(target)
    window.scrollTo(0, 0)
    document.querySelector('main').focus({ preventScroll: true })
  }, [route, chapter])

  return (
    <>
      {Page && <HomeButton />}
      {Page ? <Page /> : (
        <main className="home" tabIndex={-1}>
          <HeroSection />
          <TechStack />
          <Manifesto />
          <SelectedWork />
          <ContactClosing />
        </main>
      )}
      <VinylPlayer />
      <NavigationSidebar />
    </>
  )
}

export default function App() {
  const { route, chapter } = usePageMetadata()
  return (
    <>
      <InteractiveBackground />
      <LoadingScreen>
        <Layout route={route} chapter={chapter} />
      </LoadingScreen>
    </>
  )
}
