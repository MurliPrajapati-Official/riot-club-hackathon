import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { JOURNEY } from '../content.js'

// Pinned horizontal scroll through the participant journey.
export default function Journey() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const track = ref.current.querySelector('.journey-track')
      const distance = () => track.scrollWidth - window.innerWidth

      gsap
        .timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        .to(track, { x: () => -distance(), ease: 'none' }, 0)
        .to('.journey-progress div', { scaleX: 1, ease: 'none' }, 0)
    },
    { scope: ref },
  )

  return (
    <section className="journey" id="journey" ref={ref}>
      <div className="journey-head">
        <h2>From sign-up to stage.</h2>
      </div>

      <ol className="journey-track">
        {JOURNEY.map((step, i) => (
          <li className="step" key={step}>
            <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
            <span className={i === JOURNEY.length - 1 ? 'step-word lime' : 'step-word'}>{step}</span>
          </li>
        ))}
      </ol>

      <div className="journey-progress" aria-hidden="true">
        <div />
      </div>
    </section>
  )
}
