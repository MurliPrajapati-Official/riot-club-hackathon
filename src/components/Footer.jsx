import PreFooter from './PreFooter.jsx'
import HalftoneWordmarkFooter from './ui/halftone-wordmark-footer'
import { EVENT } from '../content.js'

export function Footer() {
  return (
    <footer className="site-footer">
      {/* 3-Column Pre-Footer matching reference */}
      <PreFooter />

      {/* Small single line separator */}
      <div className="footer-single-line" aria-hidden="true" />

      {/* Final wordmark footer */}
      <HalftoneWordmarkFooter
        wordmark="hackknights"
        label="THE R!OT CLUB"
        meta={`${EVENT.name} // DELHI, NCR // ${EVENT.dates.long.toUpperCase()}`}
        columns={[]}
        preset="night"
        palette={{
          background: '#060709',
          ink: '#ededed',
          warm: '#00ffa3',
        }}
        dotGap={6}
        radius={100}
        crop={0.2}
        grain={0.35}
        height="380px"
        backToTop={true}
      />
    </footer>
  )
}

export default Footer
