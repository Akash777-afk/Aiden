import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { AidenOrb } from './AidenOrb'

const INTRO_MS = 3200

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
        <AidenOrb />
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
