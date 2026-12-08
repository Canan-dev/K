import React from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

interface MusicPillProps {
  isPlaying: boolean
  onToggle: () => void
  className?: string
}

export const MusicPill: React.FC<MusicPillProps> = ({
  isPlaying,
  onToggle,
  className = '',
}) => {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
      whileTap={{ scale: 0.92 }}
      className={`liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 min-h-[44px] text-xs font-medium tracking-wide text-white transition-colors hover:border-sky-300/60 focus:outline-none ${className}`}
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 text-sky-300 shrink-0" />
      ) : (
        <VolumeX className="h-4 w-4 text-white/65 shrink-0" />
      )}

      {/* Animated Equalizer Bars */}
      <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <motion.span
            key={bar}
            className={`h-full w-[2.5px] rounded-full ${
              isPlaying ? 'bg-sky-300 shadow-[0_0_6px_rgba(125,211,252,0.8)]' : 'bg-white/40'
            }`}
            style={{ originY: 1, willChange: 'transform' }}
            animate={
              isPlaying
                ? {
                    scaleY: [0.25, 1, 0.4, 0.85, 0.25],
                  }
                : { scaleY: 0.28 }
            }
            transition={
              isPlaying
                ? {
                    duration: 0.85 + bar * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar * 0.12,
                  }
                : { duration: 0.25 }
            }
          />
        ))}
      </span>
    </motion.button>
  )
}
