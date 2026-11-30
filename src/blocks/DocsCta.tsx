import { REPO } from '../content/site'
import GitHubIcon from '../components/GitHubIcon'

function DocsCta() {
  return (
    <section className="docs-cta shell" id="docs">
      <div className="docs-panel" data-reveal>
        <div className="docs-blob" aria-hidden="true" />
        <div className="docs-copy">
          <h2>Explore Framyr</h2>
          <p>
            Grammar, precedence, semantics, diagnostic formats, exit codes, and
            design rationale — all in the project README.
          </p>
          <div className="docs-actions">
            <a className="button button--light" href={`${REPO}#readme`} target="_blank" rel="noreferrer">
              <GitHubIcon />
              Read the docs
            </a>
            <a className="button button--ghost-light" href={`${REPO}/blob/main/docs/keywords.md`} target="_blank" rel="noreferrer">
              Keyword reference
            </a>
          </div>
        </div>
        <div className="docs-card">
          <div className="doc-line"><span>program</span><code>→ statements</code></div>
          <div className="doc-line"><span>statement</span><code>→ let · const · function · if · while · render</code></div>
          <div className="doc-line"><span>element</span><code>→ name ( attrs ) {'{ body }'}</code></div>
          <div className="doc-line"><span>expression</span><code>→ literals · names · calls · elements</code></div>
          <div className="doc-line"><span>output</span><code>→ .html + stdout</code></div>
        </div>
      </div>
    </section>
  )
}

export default DocsCta
