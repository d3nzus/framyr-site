import { DOCS_CHAPTERS } from '../../content/docs'
import CodeCard from '../../components/CodeCard'

function Docs() {
  return (
    <div className="page-docs">
      <section className="page-head shell">
        <h1>Framyr Documentation</h1>
        <p className="section-lead">
          A guide to installing Framyr and building pages with the language.
        </p>
        <nav className="doc-toc" aria-label="Documentation topics">
          {DOCS_CHAPTERS.map((chapter) => (
            <a key={chapter.id} href={`#chapter-${chapter.id}`}>{chapter.title}</a>
          ))}
        </nav>
      </section>

      <div className="doc-topics shell">
        {DOCS_CHAPTERS.map((chapter) => (
          <article className="doc-topic" id={`chapter-${chapter.id}`} key={chapter.id}>
            <h2>{chapter.title}</h2>
            <p className="doc-body">{chapter.body}</p>
            {chapter.points.length > 0 && (
              <ul className="doc-points">
                {chapter.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {chapter.code && chapter.file && (
              <CodeCard
                code={chapter.code}
                file={chapter.file}
                footer={chapter.result}
              />
            )}
            {chapter.preview && (
              <figure className="doc-preview">
                <div className="doc-preview-bar">
                  <span className="code-dots" aria-hidden="true"><i /> <i /> <i /></span>
                  <span>{chapter.file?.replace(/\.fmyr$/, '.html')}</span>
                  <span className="doc-preview-label">rendered</span>
                </div>
                <iframe
                  className="doc-preview-frame"
                  title={`Rendered output of ${chapter.file ?? chapter.title}`}
                  sandbox="allow-scripts"
                  srcDoc={chapter.preview}
                />
                <figcaption className="doc-preview-caption">
                  Output of ./run {chapter.file}
                </figcaption>
              </figure>
            )}
            {chapter.sections && chapter.sections.length > 0 && (
              <div className="doc-sections">
                <nav className="doc-subtoc" aria-label={`${chapter.title} sections`}>
                  {chapter.sections.map((section) => (
                    <a key={section.id} href={`#chapter-${chapter.id}-${section.id}`}> {section.title}
                    </a>
                  ))}
                </nav>
                {chapter.sections.map((section) => (
                  <section
                    className="doc-section"
                    id={`chapter-${chapter.id}-${section.id}`}
                    key={section.id}
                  >
                    <h3>{section.title}</h3>
                    <p className="doc-body">{section.body}</p>
                    {section.points && section.points.length > 0 && (
                      <ul className="doc-points">
                        {section.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                    {section.code && section.file && (
                      <CodeCard
                        code={section.code}
                        file={section.file}
                        footer={section.result}
                      />
                    )}
                  </section>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default Docs
