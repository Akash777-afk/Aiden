import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValue } from 'framer-motion'

const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

/**
 * Browser voice chat: speech-to-text (Web Speech API), live mic loudness for
 * animation, and spoken replies (speechSynthesis).
 * status: 'idle' | 'listening' | 'speaking'
 */
export function useVoiceChat({ onFinal, lang = 'en-US' } = {}) {
  const supported = !!Recognition
  const [status, setStatus] = useState('idle')
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')
  const [hasLevel, setHasLevel] = useState(false)
  const level = useMotionValue(0)

  const recRef = useRef(null)
  const audioRef = useRef(null) // { stream, ctx, raf }
  const finalRef = useRef('')
  const onFinalRef = useRef(onFinal)
  onFinalRef.current = onFinal

  const stopMeter = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    cancelAnimationFrame(a.raf)
    a.stream.getTracks().forEach((t) => t.stop())
    a.ctx.close().catch(() => {})
    audioRef.current = null
    level.set(0)
    setHasLevel(false)
  }, [level])

  const startMeter = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) return
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(analyser)
      const buf = new Uint8Array(analyser.fftSize)
      const a = { stream, ctx, raf: 0 }
      audioRef.current = a
      setHasLevel(true)
      const tick = () => {
        analyser.getByteTimeDomainData(buf)
        let sum = 0
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128
          sum += v * v
        }
        level.set(Math.min(1, Math.sqrt(sum / buf.length) * 5))
        a.raf = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      /* no meter — the orb falls back to a gentle pulse */
    }
  }, [level])

  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel()
  }, [])

  const stop = useCallback(() => {
    recRef.current?.stop()
  }, [])

  const start = useCallback(() => {
    if (!supported || recRef.current) return
    cancelSpeech()
    setError('')
    setInterim('')
    finalRef.current = ''
    const rec = new Recognition()
    rec.lang = lang
    rec.interimResults = true
    rec.continuous = false
    rec.onresult = (e) => {
      let fin = ''
      let mid = ''
      for (let i = 0; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) fin += r[0].transcript
        else mid += r[0].transcript
      }
      finalRef.current = fin
      setInterim((fin + mid).trim())
    }
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setError('Microphone access was blocked. Allow it in your browser to talk with Aiden.')
      else if (e.error === 'no-speech') setError("I didn't catch that — tap the mic and try again.")
      else if (e.error !== 'aborted') setError('Voice input had a problem. Try again or switch to chat.')
    }
    rec.onend = () => {
      recRef.current = null
      stopMeter()
      setStatus((s) => (s === 'listening' ? 'idle' : s))
      const said = finalRef.current.trim()
      if (said) onFinalRef.current?.(said)
    }
    recRef.current = rec
    try {
      rec.start()
      setStatus('listening')
      startMeter()
    } catch {
      recRef.current = null
    }
  }, [supported, lang, cancelSpeech, startMeter, stopMeter])

  const speak = useCallback(
    (text) => {
      if (!window.speechSynthesis || !text) return
      cancelSpeech()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = lang
      u.rate = 1
      u.pitch = 1.05
      u.onstart = () => setStatus('speaking')
      u.onend = u.onerror = () => setStatus((s) => (s === 'speaking' ? 'idle' : s))
      window.speechSynthesis.speak(u)
    },
    [lang, cancelSpeech],
  )

  const shutUp = useCallback(() => {
    cancelSpeech()
    setStatus((s) => (s === 'speaking' ? 'idle' : s))
  }, [cancelSpeech])

  // Clean up on unmount
  useEffect(
    () => () => {
      recRef.current?.abort()
      stopMeter()
      cancelSpeech()
    },
    [stopMeter, cancelSpeech],
  )

  return { supported, status, interim, error, level, hasLevel, start, stop, speak, shutUp }
}
