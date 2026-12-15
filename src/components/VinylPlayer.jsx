import { useEffect, useRef, useState } from 'react'
import { touchFeedback } from './touchFeedback.js'
import '../styles/VinylPlayer.css'

function play(audio, onBlocked) {
  audio.play().catch(error => {
    if (error.name === 'NotAllowedError') {
      onBlocked?.()
    } else if (error.name !== 'AbortError') {
      console.warn('Audio playback failed', error)
    }
  })
}

export default function VinylPlayer() {
  const track = useRef(null)
  const autoplay = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio('/audio/lifafa.mp3')
    track.current = audio
    audio.loop = true
    audio.volume = 0.3

    const gestures = new AbortController()
    autoplay.current = gestures
    const start = () => {
      gestures.abort()
      setPlaying(!audio.paused)
    }
    const stop = () => setPlaying(false)
    const stops = ['pause', 'waiting', 'ended', 'error']
    audio.addEventListener('playing', start)
    stops.forEach(event => audio.addEventListener(event, stop))
    // LoadingScreen mounts this player only when its exit completes.
    play(audio, () => {
      const retry = () => {
        if (audio.paused) play(audio)
      }
      for (const event of ['pointerdown', 'pointerup', 'keydown', 'click']) {
        window.addEventListener(event, retry, { capture: true, signal: gestures.signal })
      }
    })

    return () => {
      gestures.abort()
      audio.removeEventListener('playing', start)
      stops.forEach(event => audio.removeEventListener(event, stop))
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      track.current = null
    }
  }, [])

  function toggleExpanded() {
    setExpanded(open => !open)
  }

  function togglePlayback() {
    const audio = track.current
    if (!audio) return
    autoplay.current.abort()
    if (playing) audio.pause()
    else play(audio)
  }

  return (
    <div className="vinyl-player" data-expanded={expanded}>
      <button
        type="button"
        className="vinyl-player__record"
        {...touchFeedback}
        aria-label={expanded ? 'Collapse music player' : 'Expand music player'}
        aria-expanded={expanded}
        onClick={toggleExpanded}
      >
        <span className="vinyl-player__disc" data-playing={playing}>
          <img src="/images/lifafa.jpeg" alt="" draggable="false" />
        </span>
      </button>
      <button type="button" className="vinyl-player__mute" {...touchFeedback} onClick={togglePlayback}>
        {playing ? 'MUTE' : 'UNMUTE'}
        <span aria-hidden="true">{playing ? 'MUTE' : 'UNMUTE'}</span>
      </button>
    </div>
  )
}
