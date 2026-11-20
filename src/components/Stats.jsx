import { useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { STATS } from '../content.js'

const ease = [0.16, 1, 0.3, 1]

export default function Stats() {
  const ref = useRef(null)

  // Numbers count up once when they scroll into view.
  useGSAP(
    () => {
      gsap.utils.toArray('.stat-num').forEach((el) => {
        const counter = { v: 0 }
        gsap.to(counter, {
          v: Number(el.dataset.value),
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.v)
          },
        })
      })
    },
    { scope: ref },
  )

  return (
    <section className="stats" ref={ref}>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1, ease }}
      >
        The essentials.
      </motion.h2>

      <div className="stats-row">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            className="stat-card"
            data-crosshair-target
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease, delay: i * 0.1 }}
          >
            <span className="stat-value">
              {s.prefix}
              <span className="stat-num" data-value={s.value}>
                0
              </span>
            </span>
            <span className="stat-label">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
