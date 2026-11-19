import { Link } from 'react-router-dom'
import { SPECS, STEPS } from '../content.js'
import { Block, PageHero, RegisterButton, Reveal, Rows } from '../components/ui.jsx'

export default function Register() {
  return (
    <>
      <PageHero
        eyebrow="Register"
        title="Claim your spot."
        sub="31 Oct – 1 Nov, Delhi. Solo, duo or a team of three."
      >
        <RegisterButton />
        <Link className="link" to="/faq">
          Read the FAQ ›
        </Link>
      </PageHero>

      <Block eyebrow="How it works" title="Four steps.">
        <Rows items={STEPS} numbered />
      </Block>

      <Block eyebrow="The details" title="Good to know.">
        <Rows items={SPECS} spec />
      </Block>

      <section className="register-end">
        <div className="register-glow static" aria-hidden="true" />
        <Reveal>
          <h2 className="register-end-title">
            See you at <span className="lime">11:00</span>.
          </h2>
          <RegisterButton />
        </Reveal>
      </section>
    </>
  )
}
