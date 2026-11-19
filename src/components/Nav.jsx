import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PAGES, EVENT, CONTACT_EMAIL, SOCIALS } from '../content.js'

const ease = [0.16, 1, 0.3, 1]

function Bolt({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13 2.5L4 13.5H12L11 21.5L20 10.5H12L13 2.5Z"
        fill="var(--lime)"
        stroke="var(--lime)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Nav({ ready }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`nav ${scrolled || open ? 'is-scrolled' : ''}`}
        initial={{ opacity: 0, y: -12 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease, delay: 0.3 }}
      >
        <div className="nav-bar">
          <Link to="/" className="brand" aria-label="The R!OT Club, home">
            <Bolt />
            <span>
              The R<span className="lime">!</span>OT Club
            </span>
          </Link>

          <nav className="nav-links" aria-label="Main" onMouseLeave={() => setHovered(null)}>
            {PAGES.map((p) => (
              <NavLink
                key={p.to}
                to={p.to}
                className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
                onMouseEnter={() => setHovered(p.to)}
              >
                {({ isActive }) => (
                  <>
                    {hovered === p.to && (
                      <motion.span
                        layoutId="nav-hover"
                        className="nav-hover"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="nav-link-label">{p.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="nav-dot"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav-right">
            <Link className="nav-cta" to="/register">
              Register
              <svg className="nav-cta-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.333 8H12.667M12.667 8L8.667 4M12.667 8L8.667 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <button
              className={open ? 'burger is-open' : 'burger'}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="burger-line" />
              <span className="burger-line" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="menu-inner">
              <nav className="menu-nav" aria-label="Mobile">
                {[{ to: '/', label: 'Home' }, ...PAGES].map((p, i) => (
                  <motion.div
                    key={p.to}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.05 + i * 0.04 }}
                  >
                    <NavLink
                      to={p.to}
                      end={p.to === '/'}
                      className={({ isActive }) => (isActive ? 'menu-link is-active' : 'menu-link')}
                    >
                      {p.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                className="menu-foot"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.3 }}
              >
                <Link className="menu-cta" to="/register">
                  Register for {EVENT.name}
                  <span aria-hidden="true">→</span>
                </Link>
                <div className="menu-meta">
                  <span>{EVENT.dates.long} · {EVENT.city}</span>
                  <span className="menu-meta-links">
                    <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>
                    {SOCIALS.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                        {s.label}
                      </a>
                    ))}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
