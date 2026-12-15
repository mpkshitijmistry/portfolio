import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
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

const internalPages = { '/me': MePage, '/contact': ContactPage, '/formal': FormalPage }

function currentRoute() {
  const legacy = location.hash.slice(1)
  return Object.hasOwn(pages, legacy) ? legacy : pagePath(location.pathname)
}

function usePageMetadata() {
  const route = useSyncExternalStore(subscribe, currentRoute)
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
  }, [route])
  return route
}

// Clip only the moving content. The sticky stages and their polygon backgrounds
// must remain free to paint behind the safe areas.
function useSafeContent(route) {
  useLayoutEffect(() => {
    const touch = matchMedia('(pointer: coarse), (max-width: 600px)')
    const viewport = window.visualViewport
    const main = document.querySelector('main')
    const layers = main.matches('.home')
      ? [...main.querySelectorAll(':scope > .hero, .toolkit, .manifesto, .marquee, .closing-content, .closing .hero')]
      : [main]
    let frame

    function update() {
      frame = 0
      const boxes = layers.map(layer => layer.getBoundingClientRect())
      // Pinch zoom pans across the layout viewport. Do not crop to the zoomed box.
      const visible = viewport?.scale === 1 ? viewport : null
      const start = visible?.offsetTop ?? 0
      const end = start + (visible?.height ?? window.innerHeight)
      layers.forEach((layer, index) => {
        const { top, bottom } = boxes[index]
        layer.style.clipPath = touch.matches
          ? `inset(calc(var(--read-start, var(--safe-top)) + ${start - top}px) -100vw calc(var(--read-end, var(--safe-bottom)) + ${bottom - end}px))`
          : ''
      })
    }

    function schedule() {
      if (!frame && touch.matches) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(main)
    touch.addEventListener('change', update)
    viewport?.addEventListener('resize', schedule)
    viewport?.addEventListener('scroll', schedule)
    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      touch.removeEventListener('change', update)
      viewport?.removeEventListener('resize', schedule)
      viewport?.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule)
    }
  }, [route])
}

function Layout({ route }) {
  const Page = internalPages[route]
  const previous = useRef(route)
  useLayoutEffect(() => {
    if (previous.current === route) return
    previous.current = route
    window.scrollTo(0, 0)
    document.querySelector('main').focus({ preventScroll: true })
  }, [route])
  useSafeContent(route)

  return (
    <>
      {Page && <HomeButton />}
      {Page ? <Page /> : (
        <main className="home" tabIndex={-1}>
          <HeroSection />
          <TechStack />
          <Manifesto />
          <ContactClosing />
        </main>
      )}
      <VinylPlayer />
      <NavigationSidebar />
    </>
  )
}

export default function App() {
  const route = usePageMetadata()
  return (
    <>
      <InteractiveBackground />
      <LoadingScreen>
        <Layout route={route} />
      </LoadingScreen>
    </>
  )
}
