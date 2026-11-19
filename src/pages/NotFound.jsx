import { Link } from 'react-router-dom'
import { PageHero } from '../components/ui.jsx'

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page broke. It didn’t glow." sub="Let’s get you back.">
      <Link className="btn" to="/">
        Go home
      </Link>
    </PageHero>
  )
}
