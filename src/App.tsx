import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { CelestialBackground } from './components/CelestialBackground'
import { IntroCurtain } from './components/IntroCurtain'
import { HeroSection } from './components/HeroSection'
import { PolaroidStack } from './components/PolaroidStack'
import { BirthdayCakeSection } from './components/BirthdayCakeSection'
import { EnvelopeSection } from './components/EnvelopeSection'
import { MusicPill } from './components/MusicPill'

export function App() {
  const statusMode = useMemo(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('status') === 'true'
  }, [])

  const [introDone, setIntroDone] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [statusCycleTick, setStatusCycleTick] = useState(0)
  const [statusBlowOut, setStatusBlowOut] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const statusTimersRef = useRef<number[]>([])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  useEffect(() => {
    return () => {
      statusTimersRef.current.forEach((id) => window.clearTimeout(id))
      statusTimersRef.current = []
    }
  }, [])

  const startStatusSequence = useCallback(() => {
    statusTimersRef.current.forEach((id) => window.clearTimeout(id))

    const scrollToSection = (id: string) => {
      const el = document.getElementById(id)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 68
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
      }
    }

    // 0s-5s: Intro montage; 5s-9s: Rising Hero showcase;
    // 9s-17s: Polaroid Stack + auto-swipes;
    // 17s-23s: Birthday Cake + auto-blowout;
    // 23s-28s: Envelope section (strictly sealed)
    const timers = [
      window.setTimeout(() => scrollToSection('photos'), 9000),
      window.setTimeout(() => setStatusCycleTick((t) => t + 1), 11500),
      window.setTimeout(() => setStatusCycleTick((t) => t + 1), 14200),
      window.setTimeout(() => scrollToSection('cake'), 17000),
      window.setTimeout(() => setStatusBlowOut(true), 19200),
      window.setTimeout(() => scrollToSection('note'), 23000),
    ]

    statusTimersRef.current = timers
  }, [])

  // Synchronous play call inside user tap handler for iPhone Safari / iOS in-app browsers
  const handleBeginAudio = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.65
      audio.loop = true
      const playPromise = audio.play()
      setAudioStarted(true)
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false))
      }
    }

    if (statusMode) {
      startStatusSequence()
    }
  }, [statusMode, startStatusSequence])

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false))
    } else {
      audio.pause()
    }
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-[#050814] text-white">
      {/* Persistent Audio Element for iOS Safari */}
      <audio
        ref={audioRef}
        src="/birthday-song.mp3"
        loop
        preload="auto"
        playsInline
      />

      {/* Ambient Celestial Starlight & Orbs */}
      <CelestialBackground />

      {/* Floating Music Control Pill during Intro Montage */}
      {!introDone && audioStarted && (
        <div className="fixed top-0 right-0 z-[60] p-4 pt-safe">
          <MusicPill isPlaying={isPlaying} onToggle={handleToggleAudio} />
        </div>
      )}

      {/* Step 0: Full-Screen Celestial Intro Curtain */}
      <AnimatePresence>
        {!introDone && (
          <IntroCurtain
            onBeginAudio={handleBeginAudio}
            onComplete={handleIntroComplete}
            statusMode={statusMode}
          />
        )}
      </AnimatePresence>

      {/* Main Website Sections */}
      <main
        className={
          introDone
            ? 'relative z-10 w-full overflow-x-hidden'
            : 'pointer-events-none h-[100dvh] overflow-hidden opacity-0'
        }
      >
        <HeroSection
          introDone={introDone}
          isPlaying={isPlaying}
          onToggleAudio={handleToggleAudio}
        />
        <PolaroidStack statusCycleTick={statusCycleTick} />
        <BirthdayCakeSection statusBlowOut={statusBlowOut} />
        <EnvelopeSection statusMode={statusMode} />
      </main>
    </div>
  )
}

export default App
