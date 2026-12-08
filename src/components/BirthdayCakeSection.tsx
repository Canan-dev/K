import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { FourPointStar } from './CelestialBackground'

interface BirthdayCakeSectionProps {
  statusBlowOut?: boolean
}

const CANDLES = [
  { id: 1, x: 96, height: 30 },
  { id: 2, x: 120, height: 36 },
  { id: 3, x: 144, height: 30 },
]

export const BirthdayCakeSection: React.FC<BirthdayCakeSectionProps> = ({
  statusBlowOut = false,
}) => {
  const [lit, setLit] = useState(true)
  const [showSmoke, setShowSmoke] = useState(false)

  const handleTapFlames = useCallback(() => {
    setLit((prev) => {
      if (!prev) return prev
      setShowSmoke(true)

      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.62 },
        colors: ['#38BDF8', '#7DD3FC', '#E0F2FE', '#FFFFFF', '#CBD5E1'],
        shapes: ['circle', 'square'],
        ticks: 240,
      })

      window.setTimeout(() => setShowSmoke(false), 2000)
      return false
    })
  }, [])

  useEffect(() => {
    if (statusBlowOut) {
      handleTapFlames()
    }
  }, [statusBlowOut, handleTapFlames])

  return (
    <section
      id="cake"
      className="relative z-10 overflow-hidden bg-[#050814] px-5 py-20 sm:py-28"
    >
      <FourPointStar className="absolute top-12 right-8 sm:right-24" size={16} delay={0.3} />
      <FourPointStar className="absolute bottom-14 left-8 sm:left-24" size={18} delay={1.0} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto max-w-md"
      >
        <div className="liquid-glass-card relative overflow-hidden rounded-[2rem] px-6 py-10 text-center sm:px-8 sm:py-12">
          {/* Specular top glow */}
          <div
            className="pointer-events-none absolute -top-20 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(56, 189, 248, 0) 70%)',
            }}
          />

          <span className="mb-2 inline-block text-[11px] font-semibold uppercase tracking-[0.26em] text-sky-300/90">
            ✦ MAKE A WISH ✦
          </span>
          <h2 className="font-editorial text-3xl font-semibold text-white sm:text-4xl">
            Birthday <span className="italic text-sky-300">Wish</span>
          </h2>
          <p className="mt-2 text-xs tracking-wide text-slate-300/85 sm:text-sm">
            {lit
              ? 'Tap the glowing candle flames to blow them out'
              : 'Your wish is out in the stars ✨'}
          </p>

          {/* Interactive Luxury Multi-Tier Cake */}
          <div className="relative mx-auto mt-6 flex w-full max-w-[260px] flex-col items-center">
            <button
              type="button"
              onClick={handleTapFlames}
              aria-label={lit ? 'Blow out birthday candles' : 'Candles extinguished'}
              className="group relative w-full cursor-pointer select-none focus:outline-none"
            >
              <svg
                viewBox="0 0 240 230"
                className="mx-auto h-auto w-full"
              >
                <defs>
                  <linearGradient id="tierWhite" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="55%" stopColor="#E2E8F0" />
                    <stop offset="100%" stopColor="#BAE6FD" />
                  </linearGradient>
                  <linearGradient id="tierSky" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="50%" stopColor="#7DD3FC" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                  <linearGradient id="silverPlate" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#94A3B8" />
                    <stop offset="50%" stopColor="#F8FAFC" />
                    <stop offset="100%" stopColor="#64748B" />
                  </linearGradient>
                  <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="45%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                  </radialGradient>
                </defs>

                {/* Silver Cake Stand */}
                <ellipse cx="120" cy="204" rx="92" ry="11" fill="url(#silverPlate)" opacity="0.9" />
                <rect x="108" y="204" width="24" height="14" rx="4" fill="url(#silverPlate)" />
                <ellipse cx="120" cy="220" rx="42" ry="6" fill="url(#silverPlate)" opacity="0.75" />

                {/* Bottom Tier */}
                <rect x="44" y="148" width="152" height="52" rx="12" fill="url(#tierWhite)" />
                <path
                  d="M44 156 Q63 168 82 156 T120 156 T158 156 T196 156 L196 148 Q120 144 44 148 Z"
                  fill="url(#tierSky)"
                  opacity="0.88"
                />
                {/* Pearls on bottom tier */}
                {[54, 70, 86, 102, 118, 134, 150, 166, 182].map((cx) => (
                  <circle key={cx} cx={cx} cy="194" r="3.2" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="0.6" />
                ))}

                {/* Middle Tier */}
                <rect x="64" y="106" width="112" height="44" rx="10" fill="url(#tierWhite)" />
                <path
                  d="M64 114 Q82 124 100 114 T138 114 T176 114 L176 106 Q120 102 64 106 Z"
                  fill="url(#tierSky)"
                  opacity="0.92"
                />
                {/* Pearls on middle tier */}
                {[74, 89, 104, 119, 134, 149, 164].map((cx) => (
                  <circle key={cx} cx={cx} cy="145" r="2.8" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="0.6" />
                ))}

                {/* Top Tier */}
                <rect x="84" y="72" width="72" height="36" rx="9" fill="url(#tierWhite)" />
                <path
                  d="M84 79 Q96 87 108 79 T132 79 T156 79 L156 72 Q120 69 84 72 Z"
                  fill="url(#tierSky)"
                />
                {/* Sparkle star emblem on cake */}
                <path
                  d="M120 162 L122 169 L129 171 L122 173 L120 180 L118 173 L111 171 L118 169 Z"
                  fill="#38BDF8"
                />

                {/* Candles */}
                {CANDLES.map((c) => (
                  <g key={c.id}>
                    <rect
                      x={c.x - 3}
                      y={72 - c.height}
                      width="6"
                      height={c.height}
                      rx="3"
                      fill="#F8FAFC"
                      stroke="#7DD3FC"
                      strokeWidth="0.8"
                    />
                    {/* Wick */}
                    <line
                      x1={c.x}
                      y1={72 - c.height}
                      x2={c.x}
                      y2={72 - c.height - 5}
                      stroke="#94A3B8"
                      strokeWidth="1.2"
                    />

                    {/* Lit Flames */}
                    {lit && (
                      <g>
                        <circle
                          cx={c.x}
                          cy={72 - c.height - 13}
                          r="14"
                          fill="url(#flameGlow)"
                          opacity="0.65"
                        />
                        <motion.path
                          d={`M${c.x} ${72 - c.height - 23} C${c.x + 5.5} ${72 - c.height - 14} ${c.x + 4.5} ${72 - c.height - 6} ${c.x} ${72 - c.height - 6} C${c.x - 4.5} ${72 - c.height - 6} ${c.x - 5.5} ${72 - c.height - 14} ${c.x} ${72 - c.height - 23} Z`}
                          fill="#FEF08A"
                          stroke="#FFFFFF"
                          strokeWidth="0.7"
                          animate={{
                            scaleY: [1, 1.15, 0.92, 1.08, 1],
                            scaleX: [1, 0.9, 1.06, 0.95, 1],
                            rotate: [-3, 3, -2, 2, -3],
                          }}
                          transition={{
                            duration: 0.9 + c.id * 0.15,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          style={{ transformOrigin: `${c.x}px ${72 - c.height - 6}px` }}
                        />
                      </g>
                    )}

                    {/* Rising Smoke Puffs & Sparkles on Extinguish */}
                    {showSmoke && (
                      <g>
                        <motion.circle
                          cx={c.x}
                          cy={72 - c.height - 8}
                          r="4"
                          fill="rgba(224, 242, 254, 0.6)"
                          initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
                          animate={{ opacity: 0, y: -38, scale: 2.2 }}
                          transition={{ duration: 1.4, ease: 'easeOut' }}
                        />
                        <motion.circle
                          cx={c.x + 5}
                          cy={72 - c.height - 10}
                          r="2.5"
                          fill="#7DD3FC"
                          initial={{ opacity: 1, y: 0 }}
                          animate={{ opacity: 0, y: -44, x: 8 }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                      </g>
                    )}
                  </g>
                ))}
              </svg>
            </button>
          </div>

          {/* Wish Reveal */}
          <AnimatePresence mode="wait">
            {!lit ? (
              <motion.div
                key="wish-revealed"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-5"
              >
                <p className="font-cormorant text-xl italic leading-relaxed text-sky-100 sm:text-2xl">
                  &ldquo;Make a good wish—glad I got to celebrate you today ✨&rdquo;
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="wish-prompt"
                initial={{ opacity: 0.8 }}
                animate={{ opacity: [0.65, 1, 0.65] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="mt-5"
              >
                <button
                  type="button"
                  onClick={handleTapFlames}
                  className="liquid-glass-pill min-h-[44px] rounded-full px-6 py-2.5 text-xs font-medium tracking-wider text-sky-100"
                >
                  Tap Candles to Blow Out ✨
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
