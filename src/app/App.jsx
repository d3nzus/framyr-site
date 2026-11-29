import '../styles/app.css'
import useReveal from '../hooks/useReveal'
import Header from '../components/Header'
import DocsCta from '../blocks/DocsCta'
import Examples from '../blocks/Examples'
import Features from '../blocks/Features'
import Footer from '../blocks/Footer'
import Hero from '../blocks/Hero'
import LanguageTour from '../blocks/LanguageTour'
import Overview from '../blocks/Overview'
import Pipeline from '../blocks/Pipeline'
import Quickstart from '../blocks/Quickstart'
import Roadmap from '../blocks/Roadmap'

function App() {
  useReveal()

  return (
    <div className="page">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Overview />
        <Features />
        <Pipeline />
        <Quickstart />
        <LanguageTour />
        <Examples />
        <Roadmap />
        <DocsCta />
      </main>
      <Footer />
    </div>
  )
}

export default App
