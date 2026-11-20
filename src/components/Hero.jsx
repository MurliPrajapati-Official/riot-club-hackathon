import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { EVENT } from '../content.js'
import GradientASCII from './GradientASCII'
import TechText from './TechText'

const ease = [0.16, 1, 0.3, 1]

export default function Hero({ ready }) {
  const ref = useRef(null)

  useEffect(() => {
    window.dispatchEvent(new Event('resize'))
  }, [ready])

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
      <div className="hero-ascii-bg" aria-hidden="true">
        <GradientASCII
          colors={['#002b1b', '#007a4d', '#00ffa3', '#80ffd1']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.7}
          gradientOpacity={0.4}
          glyphOpacity={0.65}
          glow={0.15}
        />
      </div>

      <div className="hero-inner">
        <motion.p className="eyebrow hero-eyebrow" {...fade(0)}>
          {EVENT.name}
        </motion.p>

        <motion.div className="hero-tech-container" {...fade(0.15)}>
          <TechText
            text="Build. Break. Believe."
            fontWeight={700}
            fontSize={140}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            accentColor="#ffffff"
            bounce={0.35}
            color={['#ffffff', '#ffffff', '#00ffa3']}
            colors={['#ffffff', '#ffffff', '#00ffa3']}
          />
        </motion.div>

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
