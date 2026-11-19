import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ } from '../content.js'
import { Block, NextPage, PageHero, Reveal, ease } from '../components/ui.jsx'

function Item({ q, a, open, onToggle, id }) {
  return (
    <Reveal as="li" className={open ? 'faq-item is-open' : 'faq-item'} y={16}>
      <button className="faq-q" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span>{q}</span>
        <span className="faq-icon" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="faq-a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <PageHero eyebrow="FAQ" title="Questions, answered." />

      <Block>
        <ul className="faq">
          {FAQ.map((f, i) => (
            <Item
              key={f.q}
              id={`faq-${i}`}
              {...f}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </ul>
      </Block>

      <NextPage to="/register" label="Register" />
    </>
  )
}
