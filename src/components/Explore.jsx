import { Link } from 'react-router-dom'
import { PAGES } from '../content.js'
import { Reveal } from './ui.jsx'

// An index of the site: one hairline row per page.
export default function Explore() {
  return (
    <section className="block explore">
      <Reveal className="block-head">
        <p className="eyebrow">Explore</p>
        <h2 className="block-title">Everything else.</h2>
      </Reveal>
      <ul className="explore-list">
        {PAGES.map((p, i) => (
          <Reveal as="li" key={p.to} delay={i * 0.05} y={20}>
            <Link to={p.to} className="explore-row">
              <span className="explore-label">{p.label}</span>
              <span className="explore-blurb">{p.blurb}</span>
              <span className="explore-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
