import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { EVENT, GLOW } from '../content.js'

// Pinned scroll scene: the line lights up word by word, then the glowstick snaps and glows.
export default function Manifesto() {
  const ref = useRef(null)
  const words = EVENT.line.split(' ')

  useGSAP(
    () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: ref.current, start: 'top top', end: '+=160%', scrub: 0.6, pin: true },
        })
        .to('.manifesto-text span', { opacity: 1, stagger: 0.12, ease: 'none' })
        .to('.stick span:first-child', { rotate: -16, x: -5, duration: 0.25 })
        .to('.stick span:last-child', { rotate: 16, x: 5, duration: 0.25 }, '<')
        .to('.stick span', { backgroundColor: '#00ffa3', boxShadow: GLOW, duration: 0.3 })
        .to(
          '.manifesto-glow-word',
          { color: '#00ffa3', textShadow: '0 0 14px rgba(0,255,163,0.4)', duration: 0.3 },
          '<',
        )
        .to({}, { duration: 0.3 })
    },
    { scope: ref },
  )

  return (
    <section className="manifesto" id="manifesto" ref={ref}>
      <div className="stick" aria-hidden="true">
        <span />
        <span />
      </div>
      <p className="manifesto-text">
        {words.map((w, i) => {
          const isGlow = w.toLowerCase().includes('glow')
          return (
            <span key={i} className={isGlow ? 'manifesto-glow-word' : undefined}>
              {w}
            </span>
          )
        })}
      </p>
    </section>
  )
}
