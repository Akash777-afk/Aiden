import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

const INTRO_MS = 3200

/** Glossy iridescent orb, built from layered gradients. */
function Orb({ size = 150 }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* soft glow behind the orb */}
      <motion.div
        className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(110,230,200,0.55),rgba(155,110,240,0.35)_45%,transparent_70%)] blur-2xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 overflow-hidden rounded-full bg-[#2b1d5c] shadow-[0_18px_40px_-12px_rgba(91,63,140,0.6)]">
        {/* swirling colour */}
        <motion.div
          className="absolute -inset-1/4 bg-[conic-gradient(from_0deg,#6a5cff,#b06cff,#ff7ad9,#53e0c4,#2aa7ff,#6a5cff)] blur-xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -inset-1/4 bg-[radial-gradient(circle_at_30%_70%,rgba(80,240,190,0.9),transparent_40%),radial-gradient(circle_at_75%_35%,rgba(255,120,220,0.7),transparent_40%)] mix-blend-screen blur-md"
          animate={{ rotate: -360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />
        {/* glass shading + highlight */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_55%,transparent_45%,rgba(20,10,50,0.55)_100%)]" />
        <div className="absolute top-[8%] left-[20%] h-[30%] w-[45%] rounded-full bg-[radial-gradient(ellipse,rgba(255,255,255,0.85),rgba(255,255,255,0)_70%)] blur-[2px]" />
      </div>
    </div>
  )
}

const word = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

function Words({ text, className, delay }) {
  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
    >
      {text.split(' ').map((w, i) => (
        <motion.span key={i} variants={word} className="inline-block whitespace-pre">
          {w}{' '}
        </motion.span>
      ))}
    </motion.span>
  )
}

export function ChatIntro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, INTRO_MS)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      role="dialog"
      aria-label="Starting chat with Aiden"
      onClick={onDone}
      className="fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-white via-[#F1EAFD] to-[#D9C6F7] px-6 text-center dark:from-[#1A1430] dark:via-[#251C42] dark:to-[#3A2A66]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.45 } }}
    >
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -8, 0] }}
        transition={{
          scale: { type: 'spring', stiffness: 140, damping: 13 },
          opacity: { duration: 0.4 },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
        }}
      >
        <Orb />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.45, type: 'spring', stiffness: 200, damping: 18 }}
        className="mt-10 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#7B4FE0] to-[#A98AF0] px-6 py-3 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(123,79,224,0.7)]"
      >
        <motion.span animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }} transition={{ duration: 1.6, repeat: Infinity, delay: 1 }}>
          <Sparkles className="size-5" />
        </motion.span>
        AI Assistant
      </motion.div>

      <h1 className="mt-8 max-w-md text-[30px] leading-tight font-extrabold text-[#1B1530] sm:text-4xl dark:text-white">
        <Words text="Think Better. Heal" delay={0.75} />
        <br />
        <Words text="Smarter. With Aiden." delay={1.05} />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#4A4360] dark:text-white/75"
      >
        AI-powered CBT insights for <b className="font-bold text-[#1B1530] dark:text-white">faster growth</b>, deeper clarity, and{' '}
        <b className="font-bold text-[#1B1530] dark:text-white">lasting wellness</b>
      </motion.p>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-[calc(1.5rem+var(--safe-bottom))] text-xs text-[#4A4360] dark:text-white/60"
      >
        Tap to skip
      </motion.span>
    </motion.div>
  )
}
