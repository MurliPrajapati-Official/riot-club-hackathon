import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CLUB, GLOW } from '../content.js'

// Opening sequence: a glowstick draws in, snaps, and lights up. Then the club name rises.
export default function Intro({ onDone }) {
  const root = useRef(null)
  const tl = useRef(null)

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ delay: 0.3, onComplete: onDone })
        .from('.stick', { scaleX: 0, duration: 1, ease: 'power3.inOut' })
        .to('.stick span:first-child', { rotate: -16, x: -5, duration: 0.4, ease: 'back.out(3)' }, '+=0.15')
        .to('.stick span:last-child', { rotate: 16, x: 5, duration: 0.4, ease: 'back.out(3)' }, '<')
        .to('.stick span', { backgroundColor: '#00ffa3', boxShadow: GLOW, duration: 0.5 }, '<0.1')
        .from('.intro-word', { yPercent: 110, duration: 0.9, ease: 'power4.out' }, '-=0.2')
        .to({}, { duration: 0.6 })
        .to(root.current, { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut' })
    },
    { scope: root },
  )

  const [before, after] = CLUB.split('!')

  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="stick">
        <span />
        <span />
      </div>
      <div className="mask">
        <p className="intro-word">
          {before}
          <span className="lime">!</span>
          {after}
        </p>
      </div>
      <button className="intro-skip" onClick={() => tl.current?.progress(1)}>
        Skip
      </button>
    </div>
  )
}
