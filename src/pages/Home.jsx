import Hero from '../components/Hero.jsx'
import Manifesto from '../components/Manifesto.jsx'
import Stats from '../components/Stats.jsx'
import Theme from '../components/Theme.jsx'
import Journey from '../components/Journey.jsx'
import Explore from '../components/Explore.jsx'
import Closing from '../components/Closing.jsx'

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Manifesto />
      <Stats />
      <Theme />
      <Journey />
      <Explore />
      <Closing />
    </>
  )
}
