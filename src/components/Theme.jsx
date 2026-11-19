import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { THEME } from '../content.js'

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
      <p className="eyebrow">The theme</p>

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
