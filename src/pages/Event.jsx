import { useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { AWARDS, INCLUDED, JUDGING, SCHEDULE, SPECS } from '../content.js'
import { Block, NextPage, PageHero, Reveal, Rows } from '../components/ui.jsx'

// Schedule with a lime line that fills as you scroll through the night.
function Schedule() {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.utils.toArray('.day').forEach((day) => {
        gsap.fromTo(
          day.querySelector('.day-fill'),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: day, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
          },
        )
        gsap.utils.toArray(day.querySelectorAll('.slot')).forEach((slot) => {
          gsap.fromTo(
            slot,
            { opacity: 0.25 },
            { opacity: 1, scrollTrigger: { trigger: slot, start: 'top 68%', end: 'top 58%', scrub: true } },
          )
        })
      })
    },
    { scope: ref },
  )

  return (
    <div className="schedule" ref={ref}>
      {SCHEDULE.map((d) => (
        <div className="day" key={d.day}>
          <Reveal as="h3" className="day-title">
            {d.day}
          </Reveal>
          <div className="slots-wrap">
            <span className="day-line" aria-hidden="true">
              <span className="day-fill" />
            </span>
            <ol className="slots">
              {d.items.map(([time, what]) => (
                <li className="slot" key={time + what}>
                  <span className="slot-time">{time}</span>
                  <span className="slot-what">{what}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Event() {
  return (
    <>
      <PageHero
        eyebrow="The Event"
        title="Twenty-four hours. One build."
        sub="Two days in Delhi to go from a blank screen to a working demo, with your team."
      />

      <Block eyebrow="At a glance" title="The format.">
        <Rows items={SPECS} spec />
      </Block>

      <Block eyebrow="Included" title="You bring the idea.">
        <Rows items={INCLUDED} />
      </Block>

      <Block eyebrow="Schedule" title="How the night runs.">
        <Schedule />
        <Reveal as="p" className="fine">
          Timings are indicative and may shift slightly closer to the day. All sessions take place in Delhi.
        </Reveal>
      </Block>

      <Block eyebrow="Judging" title="What wins.">
        <Rows items={JUDGING} numbered />
      </Block>

      <Block eyebrow="Awards" title="What you take home.">
        <Rows items={AWARDS} />
        <Reveal className="block-cta">
          <Link className="btn" to="/register" data-crosshair-target>
            Register for Delhi
          </Link>
        </Reveal>
      </Block>

      <NextPage to="/tracks" label="Tracks" />
    </>
  )
}
