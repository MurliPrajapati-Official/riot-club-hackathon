import { Link } from 'react-router-dom'

export default function PreFooter() {
  return (
    <section className="prefooter">
      <div className="prefooter-inner">
        {/* Left: Brand + Headline + Socials */}
        <div className="prefooter-brand-col">
          <Link to="/" className="prefooter-logo" data-crosshair-target>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00ffa3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span className="prefooter-club-name">The R!OT Club</span>
          </Link>

          <h2 className="prefooter-headline">Ideas into Impact.</h2>

          <p className="prefooter-desc">
            The proof-of-work ecosystem for student builders, designers, and young founders in Delhi.
          </p>

          <div className="prefooter-socials">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="X (Twitter)"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="Instagram"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="YouTube"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="LinkedIn"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="social-pill"
              aria-label="GitHub"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            <a
              href="mailto:contact@riotclub.org"
              className="social-pill"
              aria-label="Email"
              data-crosshair-target
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Center: NAVIGATE */}
        <div className="prefooter-nav-col">
          <p className="prefooter-col-title">NAVIGATE</p>
          <ul className="prefooter-links">
            <li>
              <Link to="/about" data-crosshair-target>About</Link>
            </li>
            <li>
              <Link to="/event" data-crosshair-target>The Event</Link>
            </li>
            <li>
              <Link to="/tracks" data-crosshair-target>Tracks</Link>
            </li>
            <li>
              <Link to="/event" data-crosshair-target>Prizes & Awards</Link>
            </li>
            <li>
              <Link to="/get-involved" data-crosshair-target>Partners</Link>
            </li>
            <li>
              <Link to="/faq" data-crosshair-target>FAQ</Link>
            </li>
          </ul>
        </div>

        {/* Right: PARTNERS */}
        <div className="prefooter-partners-col">
          <p className="prefooter-col-title">PARTNERS</p>
          <ul className="prefooter-links partners-list">
            <li><span>The R!OT Club</span></li>
            <li><span>Bielco</span></li>
            <li className="partner-venue-pill">
              <span className="venue-tag">Venue: Delhi, NCR</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

