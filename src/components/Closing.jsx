import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { EVENT } from '../content.js'

const ease = [0.16, 1, 0.3, 1]
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 1, ease, delay },
})

export default function Closing() {
  const ref = useRef(null)

  return (
    <section className="register" id="register-section" ref={ref}>
      <div className="register-content">
        <motion.p className="eyebrow" {...rise(0)}>
          {EVENT.name}
        </motion.p>

        <motion.h2 className="register-dates" {...rise(0.1)}>
          {EVENT.dates.short}
        </motion.h2>

        <motion.p className="register-sub" {...rise(0.2)}>
          Twenty-four hours of raw building in Delhi.
          <br />
          Come solo, as a duo, or as a team of three.
        </motion.p>

        <motion.div className="register-cta-wrap" {...rise(0.3)}>
          <div className="register-btn-row">
            <Link className="btn register-main-btn" to="/register" data-crosshair-target>
              Register for HackKnights
            </Link>
            <Link className="link register-sec-link" to="/event" data-crosshair-target>
              View Format & Schedule ›
            </Link>
          </div>

          <div className="register-specs-row">
            <span className="spec-pill">In-Person · Delhi, NCR</span>
            <span className="spec-pill">₹250 Entry Fee</span>
            <span className="spec-pill">24 Hours Non-Stop</span>
            <span className="spec-pill">Meals & Refreshments Covered</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
