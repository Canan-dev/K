import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { CelestialBackground } from './components/CelestialBackground'
import { IntroCurtain } from './components/IntroCurtain'
import { HeroSection } from './components/HeroSection'
import { PolaroidStack } from './components/PolaroidStack'
import { BirthdayCakeSection } from './components/BirthdayCakeSection'
import { EnvelopeSection } from './components/EnvelopeSection'
import { MusicPill } from './components/MusicPill'

export function App() {
  const [introDone, setIntroDone] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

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

  // Synchronous play call inside user tap handler for iPhone Safari / iOS in-app browsers
  const handleBeginAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.65
    audio.loop = true
    const playPromise = audio.play()
    setAudioStarted(true)
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [])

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
        <PolaroidStack />
        <BirthdayCakeSection />
        <EnvelopeSection />
      </main>
    </div>
  )
}

export default App
