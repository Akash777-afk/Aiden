import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const SPIN = { idle: 6, listening: 4, thinking: 1.8, speaking: 3.5 }

/**
 * Glossy iridescent orb, built from layered gradients.
 * state: 'idle' | 'listening' | 'thinking' | 'speaking'
 * level: optional MotionValue (0..1) — live mic loudness; the orb swells with it.
 */
export function AidenOrb({ size = 150, state = 'idle', level, glow = true, className = '' }) {
  const fallback = useMotionValue(0)
  const lv = useSpring(level ?? fallback, { stiffness: 260, damping: 18 })
  const scale = useTransform(lv, [0, 1], [1, 1.22])
  const glowScale = useTransform(lv, [0, 1], [1, 1.5])

  const spin = SPIN[state] ?? SPIN.idle
  const pulse =
    state === 'speaking'
      ? { scale: [1, 1.08, 0.97, 1.1, 1], transition: { duration: 1.1, repeat: Infinity, ease: 'easeInOut' } }
      : state === 'thinking'
        ? { scale: [1, 0.94, 1], transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } }
        : state === 'listening' && !level
          ? { scale: [1, 1.06, 1], transition: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } }
          : { scale: 1, transition: { duration: 0.4 } }

  return (
    <motion.div className={`relative ${className}`} style={{ width: size, height: size, scale }}>
      <motion.div className="absolute inset-0" animate={pulse}>
        {glow && (
          <motion.div className="absolute -inset-[16%]" style={{ scale: glowScale }}>
            <motion.div
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(110,230,200,0.55),rgba(155,110,240,0.35)_45%,transparent_70%)] blur-2xl"
              animate={{ scale: [1, 1.12, 1], opacity: state === 'idle' ? [0.7, 0.9, 0.7] : [0.85, 1, 0.85] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
        {/* listening ripples */}
        {state === 'listening' &&
          [0, 0.7].map((d) => (
            <motion.span
              key={d}
              className="absolute inset-0 rounded-full border-2 border-[#9B7BF0]/60"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 1.4, repeat: Infinity, delay: d, ease: 'easeOut' }}
            />
          ))}
        <div className="absolute inset-0 overflow-hidden rounded-full bg-[#2b1d5c] shadow-[0_18px_40px_-12px_rgba(91,63,140,0.6)]">
          {/* swirling colour */}
          <motion.div
            key={`a-${spin}`}
            className="absolute -inset-1/4 bg-[conic-gradient(from_0deg,#6a5cff,#b06cff,#ff7ad9,#53e0c4,#2aa7ff,#6a5cff)] blur-xl"
            animate={{ rotate: 360 }}
            transition={{ duration: spin, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            key={`b-${spin}`}
            className="absolute -inset-1/4 bg-[radial-gradient(circle_at_30%_70%,rgba(80,240,190,0.9),transparent_40%),radial-gradient(circle_at_75%_35%,rgba(255,120,220,0.7),transparent_40%)] mix-blend-screen blur-md"
            animate={{ rotate: -360 }}
            transition={{ duration: spin * 1.5, repeat: Infinity, ease: 'linear' }}
          />
          {/* glass shading + highlight */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_55%,transparent_45%,rgba(20,10,50,0.55)_100%)]" />
          <div className="absolute top-[8%] left-[20%] h-[30%] w-[45%] rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.85),rgba(255,255,255,0)_70%)] blur-[2px]" />
        </div>
      </motion.div>
    </motion.div>
  )
}
