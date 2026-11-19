import { ABOUT, ORGANISERS } from '../content.js'
import { Block, NextPage, PageHero, Reveal, Rows, Statement } from '../components/ui.jsx'

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title={ABOUT.title} sub={ABOUT.sub} />

      <Statement text={ABOUT.statement} />

      <Block eyebrow="What we believe" title="Three things.">
        <Rows items={ABOUT.principles} numbered />
      </Block>

      <Block eyebrow="Why it’s different" title="Not another college hackathon.">
        <Rows items={ABOUT.different} />
      </Block>

      <Block eyebrow="The team" title="The people behind it.">
        <ul className="names">
          {ORGANISERS.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 0.08}>
              {n}
            </Reveal>
          ))}
        </ul>
        <Reveal as="p" className="names-note">
          Organisers, The R<span className="lime">!</span>OT Club
        </Reveal>
      </Block>

      <NextPage to="/event" label="The Event" />
    </>
  )
}
