import { useRef, useState } from 'react'
import { TOUR } from '../content/site'
import CodeCard from '../components/CodeCard'

function LanguageTour() {
  const [tourId, setTourId] = useState<string>(TOUR[0].id)
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([])
  const current = TOUR.find((item) => item.id === tourId) ?? TOUR[0]

  const selectAt = (index: number) => {
    const next = (index + TOUR.length) % TOUR.length
    setTourId(TOUR[next].id)
    tabsRef.current[next]?.focus()
  }

  return (
    <section className="section shell section--band section--band-surface" id="language">
      <div className="section-head" data-reveal>
        <h2>The Interpreter</h2>
        <p className="section-lead">
          Framyr keeps a single environment and executor for files, element bodies,
          functions, control flow, and the REPL. These are the pieces you will use most.
        </p>
      </div>

      <div className="tour" data-reveal>
        <div
          className="tour-tabs"
          role="tablist"
          aria-label="Language topics"
          onKeyDown={(event) => {
            const index = TOUR.findIndex((item) => item.id === tourId)
            if (event.key === 'ArrowRight') {
              event.preventDefault()
              selectAt(index + 1)
            } else if (event.key === 'ArrowLeft') {
              event.preventDefault()
              selectAt(index - 1)
            } else if (event.key === 'Home') {
              event.preventDefault()
              selectAt(0)
            } else if (event.key === 'End') {
              event.preventDefault()
              selectAt(TOUR.length - 1)
            }
          }}
        >
          {TOUR.map((item, index) => (
            <button
              type="button"
              role="tab"
              key={item.id}
              id={`tour-tab-${item.id}`}
              aria-selected={tourId === item.id}
              aria-controls={`tour-panel-${item.id}`}
              tabIndex={tourId === item.id ? 0 : -1}
              ref={(node) => {
                tabsRef.current[index] = node
              }}
              className={tourId === item.id ? 'is-active' : ''}
              onClick={() => setTourId(item.id)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div
          className="tour-body"
          role="tabpanel"
          id={`tour-panel-${current.id}`}
          aria-labelledby={`tour-tab-${current.id}`}
          tabIndex={0}
        >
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
