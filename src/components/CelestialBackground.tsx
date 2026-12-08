import React from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  left: string
  size: number
  duration: number
  delay: number
  isSky: boolean
  driftX: number
}

const PARTICLES: Particle[] = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 96 + 2}%`,
  size: (i % 3) + 2,
  duration: 10 + (i % 6) * 2.2,
  delay: (i % 8) * 0.9,
  isSky: i % 2 === 0,
  driftX: ((i % 5) - 2) * 14,
}))

export const FourPointStar: React.FC<{
  className?: string
  size?: number
  delay?: number
}> = ({ className = '', size = 18, delay = 0 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    animate={{
      scale: [0.85, 1.18, 0.85],
      opacity: [0.45, 1, 0.45],
      rotate: [0, 12, 0],
    }}
    transition={{
      duration: 3.4,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <path
      d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
      fill="url(#starGrad)"
    />
    <defs>
      <linearGradient id="starGrad" x1="1" y1="1" x2="23" y2="23" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
  </motion.svg>
)

export const CelestialButterfly: React.FC<{
  className?: string
  size?: number
  delay?: number
  flip?: boolean
}> = ({ className = '', size = 34, delay = 0, flip = false }) => (
  <motion.div
    className={`pointer-events-none select-none ${className}`}
    animate={{
      y: [0, -14, 0, -8, 0],
      x: [0, flip ? -8 : 8, 0],
      rotate: [flip ? -6 : 6, flip ? 4 : -4, flip ? -6 : 6],
    }}
    transition={{
      duration: 6.5,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      animate={{ scaleX: [1, 0.68, 1] }}
      transition={{
        duration: 0.9,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: delay * 0.4,
      }}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      {/* Left upper & lower wings */}
      <path
        d="M23 23C19 13 8 7 5 13C2 19 10 25 21 25C13 27 8 34 13 38C17 41 22 35 23 27Z"
        fill="url(#wingBlue)"
        fillOpacity="0.82"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="0.9"
      />
      {/* Right upper & lower wings */}
      <path
        d="M25 23C29 13 40 7 43 13C46 19 38 25 27 25C35 27 40 34 35 38C31 41 26 35 25 27Z"
        fill="url(#wingSilver)"
        fillOpacity="0.82"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="0.9"
      />
      {/* Body */}
      <rect x="23" y="16" width="2" height="16" rx="1" fill="#E0F2FE" />
      <defs>
        <linearGradient id="wingBlue" x1="5" y1="10" x2="23" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="0.55" stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="wingSilver" x1="43" y1="10" x2="25" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#BAE6FD" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
    </motion.svg>
  </motion.div>
)

export const CelestialBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Radial-gradient ambient celestial orbs (zero CSS blur filter for 60fps on iOS) */}
      <div
        className="animate-float-gentle absolute -top-32 -left-28 h-[420px] w-[420px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(56, 189, 248, 0.06) 45%, rgba(5, 8, 20, 0) 72%)',
        }}
      />
      <div
        className="absolute top-[32%] -right-32 h-[460px] w-[460px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(125, 211, 252, 0.18) 0%, rgba(125, 211, 252, 0.05) 45%, rgba(5, 8, 20, 0) 72%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[8%] h-[380px] w-[380px] rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.14) 0%, rgba(186, 230, 253, 0.04) 45%, rgba(5, 8, 20, 0) 72%)',
        }}
      />

      {/* GPU-composited rising starlight dust particles */}
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="animate-float-particle absolute rounded-full"
          style={
            {
              left: p.left,
              bottom: '-6%',
              width: p.size,
              height: p.size,
              backgroundColor: p.isSky ? '#7DD3FC' : '#FFFFFF',
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
              '--drift-x': `${p.driftX}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
