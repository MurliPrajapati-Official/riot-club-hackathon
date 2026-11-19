import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { FORM_URL } from '../content.js'

export const ease = [0.16, 1, 0.3, 1]

/** Fades + lifts its children into view once. */
export function Reveal({ as = 'div', delay = 0, y = 30, className, children, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Large page opener: eyebrow, masked title, one line of support. */
export function PageHero({ eyebrow, title, sub, children }) {
  const words = title.split(' ')
  return (
    <header className="page-hero">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease }}
      >
        {eyebrow}
      </motion.p>
      <h1 className="page-title">
        {words.map((w, i) => (
          <span className="mask" key={i}>
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.06 }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      {sub && (
        <motion.p
          className="page-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          {sub}
        </motion.p>
      )}
      {children && (
        <motion.div
          className="page-hero-cta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.65 }}
        >
          {children}
        </motion.div>
      )}
    </header>
  )
}

/** A titled content block with a constrained width. */
export function Block({ title, eyebrow, id, children, wide }) {
  return (
    <section className={wide ? 'block block-wide' : 'block'} id={id}>
      {(eyebrow || title) && (
        <Reveal className="block-head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {title && <h2 className="block-title">{title}</h2>}
        </Reveal>
      )}
      {children}
    </section>
  )
}

/** Hairline-separated rows (no cards). */
export function Rows({ items, numbered, spec }) {
  return (
    <ul className={spec ? 'rows rows-spec' : 'rows'}>
      {items.map((it, i) => (
        <Reveal as="li" className="row" key={it.title || it.label} delay={i * 0.05} y={20}>
          <span className="row-title">
            {numbered && <span className="row-num">{String(i + 1).padStart(2, '0')}</span>}
            {it.title || it.label}
          </span>
          <span className="row-text">
            {it.text || it.value}
            {it.action}
          </span>
        </Reveal>
      ))}
    </ul>
  )
}

/** Big centred sentence that lights up word by word as it scrolls through. */
export function Statement({ text, accentLast = true }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.to('.statement span', {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
      })
    },
    { scope: ref },
  )
  const words = text.split(' ')
  return (
    <section className="statement-wrap" ref={ref}>
      <p className="statement">
        {words.map((w, i) => (
          <span key={i} className={accentLast && i === words.length - 1 ? 'lime' : undefined}>
            {w}
          </span>
        ))}
      </p>
    </section>
  )
}

/** The large "next page" link at the bottom of each page. */
export function NextPage({ to, label }) {
  return (
    <section className="next-page">
      <Reveal>
        <p className="eyebrow">Next</p>
        <Link to={to} className="next-link">
          {label} <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </section>
  )
}

/** The registration button: links to the form once FORM_URL is set. */
export function RegisterButton({ children = 'Register now' }) {
  if (!FORM_URL) {
    return (
      <span className="btn btn-soon" aria-disabled="true">
        Registrations open soon
      </span>
    )
  }
  return (
    <a className="btn" href={FORM_URL} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
