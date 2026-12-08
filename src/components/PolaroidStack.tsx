import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, type PanInfo } from 'framer-motion'
import { CelestialButterfly, FourPointStar } from './CelestialBackground'

interface PolaroidStackProps {
  statusCycleTick?: number
}

interface PhotoCard {
  id: number
  src: string
  caption: string
  tilt: number
}

const PHOTOS: PhotoCard[] = [
  {
    id: 1,
    src: '/kayla1.jpg',
    caption: 'Golden light & effortless grace ✦',
    tilt: -3,
  },
  {
    id: 2,
    src: '/kayla2.jpg',
    caption: 'Pure poise & radiant energy ✨',
    tilt: 4,
  },
  {
    id: 3,
    src: '/kayla3.jpg',
    caption: 'Sweetest smile & birthday glow 🌙',
    tilt: -2,
  },
]

const GiftBoxDecor: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="42"
    height="42"
    viewBox="0 0 48 48"
    fill="none"
    className={`animate-float-gentle pointer-events-none select-none ${className}`}
  >
    {/* Box body */}
    <rect
      x="8"
      y="20"
      width="32"
      height="22"
      rx="4"
      fill="rgba(56, 189, 248, 0.2)"
      stroke="rgba(255, 255, 255, 0.65)"
      strokeWidth="1.4"
    />
    {/* Lid */}
    <rect
      x="6"
      y="14"
      width="36"
      height="7"
      rx="3"
      fill="rgba(125, 211, 252, 0.3)"
      stroke="rgba(255, 255, 255, 0.75)"
      strokeWidth="1.4"
    />
    {/* Vertical satin ribbon */}
    <rect x="21.5" y="14" width="5" height="28" fill="rgba(224, 242, 254, 0.8)" />
    {/* Satin bow */}
    <path
      d="M24 14C20 8 13 9 14 13C15 15 21 14 24 14ZM24 14C28 8 35 9 34 13C33 15 27 14 24 14Z"
      fill="rgba(186, 230, 253, 0.85)"
      stroke="#FFFFFF"
      strokeWidth="1.1"
    />
  </svg>
)

export const PolaroidStack: React.FC<PolaroidStackProps> = ({
  statusCycleTick = 0,
}) => {
  const [order, setOrder] = useState<number[]>([0, 1, 2])
  const didDragRef = useRef(false)

  const cycleNext = useCallback(() => {
    setOrder((prev) => {
      const [first, ...rest] = prev
      return [...rest, first]
    })
  }, [])

  useEffect(() => {
    if (statusCycleTick > 0) {
      cycleNext()
    }
  }, [statusCycleTick, cycleNext])

  const handleDragStart = () => {
    didDragRef.current = false
  }

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 8) {
      didDragRef.current = true
    }
  }

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 250) {
      cycleNext()
    }
  }

  const handleCardTap = () => {
    if (!didDragRef.current) {
      cycleNext()
    }
    didDragRef.current = false
  }

  return (
    <section
      id="photos"
      className="relative z-10 overflow-hidden bg-[#050814] px-5 py-24 sm:py-32"
    >
      {/* Decorative celestial elements around the section */}
      <CelestialButterfly className="absolute top-14 left-4 sm:left-16" size={38} delay={0.3} />
      <CelestialButterfly
        className="absolute top-28 right-4 sm:right-16"
        size={34}
        delay={1.2}
        flip
      />
      <GiftBoxDecor className="absolute bottom-16 left-5 sm:left-20" />
      <GiftBoxDecor className="absolute bottom-24 right-6 sm:right-20" />
      <FourPointStar className="absolute top-20 left-1/4" size={14} delay={0.4} />
      <FourPointStar className="absolute bottom-20 right-1/4" size={18} delay={1.1} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mx-auto flex max-w-md flex-col items-center text-center"
      >
        <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-sky-300/90">
          ✦ CELEBRATION MOMENTS ✦
        </span>
        <h2 className="font-editorial text-3xl font-semibold text-white sm:text-4xl">
          Shining <span className="italic text-sky-300">Bright</span>
        </h2>
        <p className="mt-2.5 text-sm text-slate-300/85">
          Tap or swipe through the Polaroids
        </p>

        {/* Interactive Polaroid Stack */}
        <div className="relative mt-10 h-[430px] w-[78vw] max-w-[310px] sm:h-[460px]">
          {order.map((photoIdx, stackPos) => {
            const photo = PHOTOS[photoIdx]
            const isTop = stackPos === 0
            const offsetY = stackPos * 10
            const scale = 1 - stackPos * 0.055
            const rotate = isTop ? 0 : photo.tilt * (stackPos === 1 ? 1 : -1.2)

            return (
              <motion.div
                key={photo.id}
                style={{
                  zIndex: PHOTOS.length - stackPos,
                  originX: 0.5,
                  originY: 0.5,
                  touchAction: isTop ? 'pan-y' : 'auto',
                  willChange: 'transform, opacity',
                }}
                initial={false}
                animate={{
                  scale,
                  opacity: 1 - stackPos * 0.14,
                  y: offsetY,
                  x: 0,
                  rotate,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 28,
                  mass: 0.85,
                }}
                drag={isTop ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragStart={isTop ? handleDragStart : undefined}
                onDrag={isTop ? handleDrag : undefined}
                onDragEnd={isTop ? handleDragEnd : undefined}
                onTap={isTop ? handleCardTap : undefined}
                whileTap={isTop ? { scale: 0.975 } : undefined}
                className={`liquid-glass-card absolute inset-0 flex flex-col rounded-[1.75rem] p-3 pb-5 ${
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.25rem] border border-white/25 bg-slate-900">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    draggable={false}
                    decoding="async"
                    className="h-full w-full object-cover object-top select-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050814]/35 via-transparent to-white/5" />
                </div>

                <div
                  className={`mt-3.5 flex items-center justify-between px-1.5 transition-opacity duration-200 ${
                    isTop ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <span className="font-cormorant text-base italic text-sky-100 sm:text-lg">
                    {photo.caption}
                  </span>
                  <span className="text-[11px] font-medium text-sky-300/80">
                    0{photo.id}/03
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stack Indicator Dots */}
        <div className="mt-8 flex items-center gap-2.5">
          {PHOTOS.map((p, idx) => {
            const active = order[0] === idx
            return (
              <button
                key={p.id}
                type="button"
                aria-label={`Show photo ${idx + 1}`}
                onClick={cycleNext}
                className={`h-2 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.85)]'
                    : 'w-2 bg-white/30'
                }`}
              />
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
