import React from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { MusicPill } from './MusicPill'

interface HeroSectionProps {
  introDone: boolean
  isPlaying: boolean
  onToggleAudio: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  introDone,
  isPlaying,
  onToggleAudio,
}) => {
  const handleOpenSurprise = () => {
    confetti({
      particleCount: 95,
      spread: 75,
      origin: { y: 0.72 },
      colors: ['#38BDF8', '#7DD3FC', '#E0F2FE', '#FFFFFF', '#BAE6FD'],
      shapes: ['circle', 'square'],
      ticks: 220,
    })

    const target = document.getElementById('photos')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="home"
      className="relative h-[100dvh] w-full overflow-hidden bg-[#050814]"
    >
      {/* Floating Liquid Glass Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-safe sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="liquid-glass mx-auto flex max-w-3xl items-center justify-between gap-2 rounded-full px-3.5 py-2 sm:px-5"
        >
          <a
            href="#home"
            className="font-editorial shrink-0 text-sm font-semibold tracking-wide text-white sm:text-base"
          >
            Kayla <span className="text-sky-300">✦</span>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-5">
            {[
              { label: 'HOME', href: '#home' },
              { label: 'PHOTOS', href: '#photos' },
              { label: 'CAKE', href: '#cake' },
              { label: 'NOTE', href: '#note' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="py-2 text-[10px] font-semibold tracking-[0.14em] text-slate-200/90 transition-colors hover:text-sky-300 sm:text-[11px]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <MusicPill isPlaying={isPlaying} onToggle={onToggleAudio} />
        </nav>
      </header>

      {/* Rising Edge-to-Edge Hero Photo */}
      <motion.div
        initial={{ y: '100%' }}
        animate={introDone ? { y: '0%' } : { y: '100%' }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0 h-[100dvh] w-full overflow-hidden"
      >
        <motion.img
          src="/kayla1.jpg"
          alt="Kayla portrait"
          animate={introDone ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.2,
          }}
          className="h-[100dvh] w-full object-cover object-top will-change-transform"
        />

        {/* Rich dark midnight-blue & sky-blue gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/55 to-[#050814]/40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-sky-300/10" />
      </motion.div>

      {/* Hero Editorial Text Content */}
      <div className="relative z-10 flex h-[100dvh] w-full flex-col items-center justify-end px-5 pb-14 text-center sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
          animate={
            introDone
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 26, filter: 'blur(8px)' }
          }
          transition={{ duration: 0.9, delay: 0.75, ease: 'easeOut' }}
          className="flex max-w-xl flex-col items-center"
        >
          <span className="liquid-glass-pill mb-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            🌙 TONIGHT WE CELEBRATE YOU
          </span>

          <h1 className="font-editorial text-5xl font-semibold leading-[1.02] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)] sm:text-7xl">
            Happy Birthday
          </h1>

          <span className="font-editorial mt-1 bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-6xl font-semibold italic leading-[1.08] text-transparent drop-shadow-[0_0_24px_rgba(56,189,248,0.45)] sm:text-8xl">
            Kayla
          </span>

          <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-slate-200/95 sm:text-base">
            Here&rsquo;s to one of my favorite people—wishing you the best year ahead
          </p>

          <motion.button
            type="button"
            onClick={handleOpenSurprise}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            className="liquid-glass-pill mt-7 min-h-[48px] rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_32px_rgba(56,189,248,0.4)] transition-all hover:border-sky-300/60"
          >
            OPEN YOUR SURPRISE
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
