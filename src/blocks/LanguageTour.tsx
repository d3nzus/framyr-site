import { useState } from 'react'
import { TOUR } from '../content/site'
import CodeCard from '../components/CodeCard'

function LanguageTour() {
  const [tourId, setTourId] = useState<string>(TOUR[0].id)
  const current = TOUR.find((item) => item.id === tourId) ?? TOUR[0]

  return (
    <section className="section shell section--band section--band-surface" id="language">
      <div className="section-head" data-reveal>
        <h2>The Interpreter</h2>
        <p className="section-lead">
          Framyr keeps a single environment and executor for files, element bodies,
          control flow, and the REPL. These are the pieces you will use most.
        </p>
      </div>

      <div className="tour" data-reveal>
        <div className="tour-tabs" role="tablist" aria-label="Language topics">
          {TOUR.map((item) => (
            <button
              type="button"
              role="tab"
              key={item.id}
              aria-selected={tourId === item.id}
              className={tourId === item.id ? 'is-active' : ''}
              onClick={() => setTourId(item.id)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="tour-body">
          <div className="tour-copy">
            <h3>{current.title}</h3>
            <p>{current.body}</p>
            <ul className="tour-points">
              {current.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <span className="result-pill">{current.result}</span>
          </div>
          <CodeCard code={current.code} file={current.file} />
        </div>
      </div>
    </section>
  )
}

export default LanguageTour
