import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { EVENT } from '../content.js'

const ease = [0.16, 1, 0.3, 1]

export default function Hero({ ready }) {
  const ref = useRef(null)

  const fade = (delay) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease, delay },
  })

  // Apple-style recede: the hero shrinks and fades as you scroll away.
  useGSAP(
    () => {
      gsap.to('.hero-inner', {
        scale: 0.88,
        opacity: 0,
        y: -40,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section className="hero" ref={ref}>
      <div className="hero-inner">
        <motion.p className="eyebrow" {...fade(0)}>
          {EVENT.name}
        </motion.p>

        <h1 className="hero-title">
          {EVENT.tagline.map((word, i) => (
            <span className="mask" key={word}>
              <motion.span
                className={i === EVENT.tagline.length - 1 ? 'lime' : undefined}
                initial={{ y: '110%' }}
                animate={ready ? { y: 0 } : undefined}
                transition={{ duration: 1.2, ease, delay: 0.15 + i * 0.12 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="hero-sub" {...fade(0.6)}>
          {EVENT.summary}
        </motion.p>

        <motion.div className="hero-cta" {...fade(0.75)}>
          <Link className="btn" to="/register">Register</Link>
          <a className="link" href="#manifesto">Learn more ›</a>
        </motion.div>

        <motion.p className="hero-date" {...fade(0.9)}>
          {EVENT.dates.long} · {EVENT.city}
        </motion.p>
      </div>
    </section>
  )
}
