import { EXAMPLES, REPO } from '../content/site'
import ArrowIcon from '../components/ArrowIcon'

function Examples() {
  return (
    <section className="section shell section--band section--band-cream" id="examples">
      <div className="section-head" data-reveal>
        <h2>Examples you can run right now.</h2>
      </div>

      <div className="example-grid">
        {EXAMPLES.map((example) => (
          <a
            className="example-card"
            key={example.file}
            href={`${REPO}/blob/main/examples/${example.file}`}
            target="_blank"
            rel="noreferrer"
            data-reveal
          >
            <h3>{example.title}</h3>
            <p>{example.blurb}</p>
            <pre className="example-code" aria-hidden="true">{example.code.split('\n').slice(0, 4).join('\n')}</pre>
            <span className="example-link">
              <code>{example.file}</code>
              <ArrowIcon size={16} />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Examples
