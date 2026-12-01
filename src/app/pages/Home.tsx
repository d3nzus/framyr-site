import useReveal from '../../hooks/useReveal'
import DocsCta from '../../blocks/DocsCta'
import Features from '../../blocks/Features'
import Hero from '../../blocks/Hero'
import Overview from '../../blocks/Overview'
import Pipeline from '../../blocks/Pipeline'
import Quickstart from '../../blocks/Quickstart'

function Home() {
  useReveal()

  return (
    <>
      <Hero />
      <Overview />
      <Features />
      <Pipeline />
      <Quickstart />
      <DocsCta />
    </>
  )
}

export default Home
