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

function Layout({ route }) {
  const Page = internalPages[route]
  const previous = useRef(route)
  useLayoutEffect(bindTouchFeedback, [route])
  useLayoutEffect(() => {
    if (previous.current === route) return
    previous.current = route
    window.scrollTo(0, 0)
    document.querySelector('main').focus({ preventScroll: true })
  }, [route])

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
