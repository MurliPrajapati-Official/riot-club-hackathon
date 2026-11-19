import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { TRACKS } from '../content.js'
import { NextPage, PageHero } from '../components/ui.jsx'

// One full screen per track. Each name grows into place as it scrolls up.
export default function Tracks() {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.utils.toArray('.track').forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: 'top 85%', end: 'center 55%', scrub: 0.6 },
          })
          .fromTo(el.querySelector('.track-name'), { scale: 0.82, opacity: 0.1 }, { scale: 1, opacity: 1, ease: 'none' })
          .fromTo(
            el.querySelectorAll('.track-meta > *'),
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, stagger: 0.1, ease: 'none' },
            0.3,
          )
      })
    },
    { scope: ref },
  )

  return (
    <>
      <PageHero
        eyebrow="Tracks"
        title="Pick a problem worth losing sleep over."
        sub="Five tracks. Every team picks one. The full problem statements are revealed at the opening ceremony."
      />

      <div ref={ref}>
        {TRACKS.map((t, i) => (
          <section className="track" key={t.name}>
            <p className="track-count">
              {String(i + 1).padStart(2, '0')} / {String(TRACKS.length).padStart(2, '0')}
            </p>
            <h2 className={i === TRACKS.length - 1 ? 'track-name lime' : 'track-name'}>{t.name}</h2>
            <div className="track-meta">
              <p className="track-area">{t.area}</p>
              <p className="track-line">{t.line}</p>
              <p className="track-eg">e.g. {t.examples.join(' · ')}</p>
            </div>
          </section>
        ))}
      </div>

      <NextPage to="/get-involved" label="Get Involved" />
    </>
  )
}
