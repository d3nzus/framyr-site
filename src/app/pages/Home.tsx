import useReveal from '../../hooks/useReveal'
import DocsCta from '../../blocks/DocsCta'
import Examples from '../../blocks/Examples'
import Features from '../../blocks/Features'
import Hero from '../../blocks/Hero'
import LanguageTour from '../../blocks/LanguageTour'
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
      <LanguageTour />
      <Examples />
      <DocsCta />
    </>
  )
}

export default Home
