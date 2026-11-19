import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { EVENT } from '../content.js'

const ease = [0.16, 1, 0.3, 1]
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.6 },
  transition: { duration: 1, ease, delay },
})

export default function Closing() {
  const ref = useRef(null)

  // A soft lime glow swells behind the final call to action.
  useGSAP(
    () => {
      gsap.fromTo(
        '.register-glow',
        { opacity: 0, scale: 0.6 },
        {
          opacity: 1,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'center center', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <section className="register" ref={ref}>
      <div className="register-glow" aria-hidden="true" />
      <motion.p className="eyebrow" {...rise()}>
        {EVENT.name}
      </motion.p>
      <motion.h2 {...rise(0.1)}>{EVENT.dates.short}</motion.h2>
      <motion.p {...rise(0.2)}>Come solo, as a duo, or as a team of three.</motion.p>
      <motion.div {...rise(0.3)}>
        <Link className="btn" to="/register">
          Register
        </Link>
      </motion.div>
    </section>
  )
}
