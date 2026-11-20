import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { THEME } from '../content.js'
import CrystalizedBall from './CrystalizedBall.jsx'

// One word at a time: the six feelings the event is built around.
export default function Theme() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.5 })
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setI((n) => (n + 1) % THEME.length), 1700)
    return () => clearInterval(id)
  }, [inView])

  return (
    <section className="theme" id="theme" ref={ref}>
      <div className="theme-ball-bg" aria-hidden="true">
        <CrystalizedBall
          preset="aurora"
          color="#00ffa3"
          size={0.65}
          strands={4}
          crackle={0.5}
          flares={0.4}
          glow={0.6}
          particleCount={10000}
          fill={0.45}
          motion="drift"
          interactive={true}
          hoverStrength={0.5}
        />
      </div>

      <p className="eyebrow theme-eyebrow">The theme</p>

      <div className="theme-word" aria-live="polite">
        <AnimatePresence initial={false}>
          <motion.span
            key={THEME[i]}
            className={i === THEME.length - 1 ? 'lime' : undefined}
            initial={{ opacity: 0, y: 50, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -50, filter: 'blur(12px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {THEME[i]}
          </motion.span>
        </AnimatePresence>
      </div>

      <p className="theme-note">Six feelings. Twenty-four hours.</p>

      <div className="theme-dots" aria-hidden="true">
        {THEME.map((t, n) => (
          <i key={t} className={n === i ? 'on' : undefined} />
        ))}
      </div>
    </section>
  )
}
