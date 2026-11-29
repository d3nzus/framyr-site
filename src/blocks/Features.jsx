import { FEATURES } from '../content/site'
import RichText from '../components/RichText'

function Features() {
  return (
    <section className="section section--tight shell section--band section--band-cream" id="features">
      <div className="section-head" data-reveal>
        <h2>Why choose Framyr?</h2>
      </div>
      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <article className="feature-card" key={feature.number} data-reveal>
            <span className="feature-number">{feature.number}</span>
            <h3>{feature.title}</h3>
            <p><RichText text={feature.body} /></p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Features
