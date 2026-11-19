import { CONTACT_EMAIL, IN_KIND, PERKS, WAYS } from '../content.js'
import { Block, NextPage, PageHero, Reveal, Rows } from '../components/ui.jsx'

const mail = (subject) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`HackKnights: ${subject}`)}`

export default function Involved() {
  const ways = WAYS.map((w) => ({
    ...w,
    action: (
      <a className="link row-link" href={mail(w.subject)}>
        Get in touch ›
      </a>
    ),
  }))

  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Make it happen with us."
        sub="HackKnights runs on people who show up. Here’s how you can."
      />

      <Block eyebrow="Four ways in" title="Choose your role.">
        <Rows items={ways} />
      </Block>

      <Block eyebrow="For partners" title="Why sponsor.">
        <Rows items={PERKS} numbered />
      </Block>

      <Block eyebrow="In-kind" title="Not cash? Still counts.">
        <Reveal as="p" className="inkind">
          {IN_KIND.map((item, i) => (
            <span key={item}>
              {item}
              {i < IN_KIND.length - 1 && <i className="lime"> · </i>}
            </span>
          ))}
        </Reveal>
      </Block>

      <section className="contact">
        <Reveal>
          <p className="eyebrow">Talk to us</p>
          <a className="contact-mail" href={mail('Partnership')}>
            {CONTACT_EMAIL}
          </a>
        </Reveal>
      </section>

      <NextPage to="/faq" label="FAQ" />
    </>
  )
}
