import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FourPointStar } from './CelestialBackground'

interface IntroCurtainProps {
  onBeginAudio: () => void
  onComplete: () => void
}

const MONTAGE_PHOTOS = ['/kayla1.jpg', '/kayla2.jpg', '/kayla3.jpg']

export const IntroCurtain: React.FC<IntroCurtainProps> = ({
  onBeginAudio,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'awaiting' | 'montage'>('awaiting')
  const [photoIndex, setPhotoIndex] = useState(0)
  const [textStep, setTextStep] = useState(0)

  const handleTapBegin = () => {
    onBeginAudio()
    setPhase('montage')
  }

  useEffect(() => {
    if (phase !== 'montage') return

    const photoTimer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % MONTAGE_PHOTOS.length)
    }, 1700)

    const textTimer = window.setTimeout(() => {
      setTextStep(1)
    }, 2400)

    const completeTimer = window.setTimeout(() => {
      onComplete()
    }, 5600)

    return () => {
      window.clearInterval(photoTimer)
      window.clearTimeout(textTimer)
      window.clearTimeout(completeTimer)
    }
  }, [phase, onComplete])

  return (
    <motion.div
      key="intro-curtain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(16px)', scale: 1.04 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#050814] px-6 pt-safe pb-safe"
    >
      {/* Celestial radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(56, 189, 248, 0.22) 0%, rgba(125, 211, 252, 0.08) 32%, rgba(5, 8, 20, 0.96) 76%)',
        }}
      />

      {/* Twinkling stars */}
      <FourPointStar className="absolute top-[16%] left-[14%]" size={16} delay={0.2} />
      <FourPointStar className="absolute top-[22%] right-[16%]" size={22} delay={0.8} />
      <FourPointStar className="absolute bottom-[20%] left-[20%]" size={14} delay={1.4} />
      <FourPointStar className="absolute bottom-[24%] right-[14%]" size={18} delay={0.5} />

      <AnimatePresence mode="wait">
        {phase === 'awaiting' ? (
          <motion.div
            key="awaiting-tap"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 flex max-w-sm flex-col items-center text-center"
          >
            <div className="liquid-glass mb-6 flex h-16 w-16 items-center justify-center rounded-full">
              <span className="text-2xl text-sky-200 drop-shadow-[0_0_12px_rgba(125,211,252,0.8)]">
                ✦
              </span>
            </div>

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-300/90">
              13 December 2026
            </p>
            <h1 className="font-editorial mb-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              For <span className="italic text-sky-300">Kayla</span>
            </h1>
            <p className="mb-10 max-w-[270px] text-sm leading-relaxed text-slate-300/90">
              A little celestial surprise is waiting for you. Tap below with your sound on.
            </p>

            {/* Glowing Tap to Begin button with pulsing sky-blue ring */}
            <div className="relative flex items-center justify-center">
              <motion.span
                className="pointer-events-none absolute -inset-2 rounded-full border border-sky-300/60"
                animate={{ scale: [1, 1.18, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.span
                className="pointer-events-none absolute -inset-4 rounded-full bg-sky-400/20 blur-xl"
                animate={{ opacity: [0.35, 0.75, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.button
                type="button"
                onClick={handleTapBegin}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                className="liquid-glass-pill relative z-10 min-h-[52px] rounded-full px-8 py-3.5 text-sm font-semibold tracking-wider text-white shadow-[0_0_30px_rgba(56,189,248,0.45)] transition-all"
              >
                Tap to Begin ✨
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="montage-showcase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex w-full max-w-md flex-col items-center justify-center text-center"
          >
            {/* Floating Liquid Glass Photo Frame */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="liquid-glass-card relative mb-8 aspect-[3/4] w-[72vw] max-w-[290px] overflow-hidden rounded-[2rem] p-2.5"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] border border-white/25">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={MONTAGE_PHOTOS[photoIndex]}
                    src={MONTAGE_PHOTOS[photoIndex]}
                    alt={`Kayla celebration moment ${photoIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.0, ease: 'easeOut' }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/65 via-transparent to-sky-300/10" />
              </div>
            </motion.div>

            {/* Staggered poetic animated text */}
            <div className="min-h-[84px] px-2 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {textStep === 0 ? (
                  <motion.p
                    key="poetic-1"
                    initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                    transition={{ duration: 0.8 }}
                    className="font-cormorant text-2xl italic leading-snug text-sky-100 sm:text-3xl"
                  >
                    &ldquo;Today is all about celebrating someone truly special...&rdquo;
                  </motion.p>
                ) : (
                  <motion.p
                    key="poetic-2"
                    initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85 }}
                    className="font-cormorant text-xl italic leading-relaxed text-white sm:text-2xl"
                  >
                    Happy Birthday, <span className="text-sky-300">Kayla ✨</span> Wishing you
                    pure happiness, big wins, and the best year ahead.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Skip / Enter early button */}
            <motion.button
              type="button"
              onClick={onComplete}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              whileTap={{ scale: 0.95 }}
              className="liquid-glass-pill mt-6 min-h-[44px] rounded-full px-6 py-2.5 text-xs font-medium tracking-wider text-sky-100/95 transition-colors hover:text-white"
            >
              Enter Your Surprise →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
