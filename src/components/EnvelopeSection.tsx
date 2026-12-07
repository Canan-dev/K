import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'

export const EnvelopeSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Gentle scroll-linked parallax on the celestial anime artwork
  const artY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      id="note"
      ref={sectionRef}
      className="relative z-10 min-h-[100dvh] w-full overflow-hidden bg-[#050814] px-5 py-24 sm:py-32"
    >
      {/* Full-bleed Celestial Art Backdrop with Parallax + Weightless Idle Floating */}
      <motion.div
        style={{ y: artY }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 overflow-hidden"
        aria-hidden="true"
      >
        <motion.img
          src="/celestial-art.png"
          alt=""
          animate={{ y: [0, -10, 0], scale: [1.03, 1.06, 1.03] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="h-full w-full object-cover object-top"
        />
      </motion.div>

      {/* Dark midnight-blue overlay (65% opacity) + subtle top & bottom gradient fades */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#050814]/65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050814] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050814] to-transparent"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 36, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center"
      >
        <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-300/95">
          A PERSONAL NOTE
        </span>
        <h2 className="font-editorial text-4xl font-semibold text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-5xl">
          For Your Eyes Only
        </h2>

        {/* Interactive Liquid Glass Envelope */}
        <div className="mt-10 w-full">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={() => setIsOpen(true)}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                  y: -14,
                  transition: { duration: 0.35 },
                }}
                whileTap={{ scale: 0.97 }}
                className="liquid-glass-card group relative mx-auto flex h-64 w-full max-w-[340px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[1.75rem] p-6 text-center focus:outline-none"
              >
                {/* Envelope top flap lines */}
                <svg
                  viewBox="0 0 340 140"
                  className="pointer-events-none absolute top-0 left-0 w-full opacity-55"
                  fill="none"
                >
                  <path
                    d="M0 0 L170 112 L340 0"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 140 L118 68 M340 140 L222 68"
                    stroke="rgba(125,211,252,0.28)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Glowing Star Wax Seal with Pulsing Ring (strictly no hearts) */}
                <div className="relative flex items-center justify-center">
                  <motion.span
                    className="pointer-events-none absolute -inset-3 rounded-full border border-sky-300/55"
                    animate={{ scale: [1, 1.25, 1], opacity: [0.75, 0, 0.75] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.div
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-gradient-to-br from-sky-200/40 via-sky-400/35 to-slate-200/25 shadow-[0_0_28px_rgba(56,189,248,0.55)] backdrop-blur-xl"
                  >
                    <span className="text-2xl text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]">
                      ✦
                    </span>
                  </motion.div>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
                  Tap Seal to Open
                </p>
              </motion.button>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 28, rotateX: -18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="liquid-glass-letter relative mx-auto w-full max-w-[380px] rounded-[2rem] p-7 text-left sm:p-9"
              >
                {/* Top-right date in soft sky blue */}
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm text-sky-300/90">✦</span>
                  <span className="text-xs font-medium tracking-wider text-sky-300">
                    13 December 2026
                  </span>
                </div>

                {/* Italic greeting */}
                <p className="font-cormorant mb-4 text-2xl font-semibold italic text-white">
                  Dear Kayla,
                </p>

                {/* Warm, subtle message */}
                <div className="space-y-4 text-[14.5px] leading-relaxed text-slate-100/95">
                  <p>
                    Happy birthday! Today&rsquo;s all about celebrating you—your energy, your
                    sense of humor, and the way you effortlessly make things more fun just by
                    being around.
                  </p>
                  <p>
                    I hope today treats you to good vibes, great company, and everything
                    you&rsquo;ve been hoping for. You genuinely deserve a year packed with big
                    wins and moments that make you smile.
                  </p>
                  <p>
                    Have the best birthday—glad I got to celebrate you today ✨
                  </p>
                </div>

                {/* Italic sign-off */}
                <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-5">
                  <p className="font-cormorant text-xl italic text-sky-200">
                    Wishing you the best, Canan
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-h-[44px] px-2 text-[11px] font-medium uppercase tracking-widest text-slate-300/75 hover:text-white"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="mt-16 pb-safe text-center text-[11px] tracking-[0.2em] text-slate-400/80 uppercase">
          Made for Kayla ✦ 13.12.2026
        </footer>
      </motion.div>
    </section>
  )
}
