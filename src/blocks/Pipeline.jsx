import { PIPELINE } from '../content/site'

function Pipeline() {
  return (
    <section className="pipeline-band" aria-label="Language pipeline">
      <div className="shell pipeline">
        {PIPELINE.map((step, index) => (
          <div className="pipeline-step" key={step.label}>
            <span className="pipeline-label">{step.label}</span>
            <span className="pipeline-note">{step.note}</span>
            {index < PIPELINE.length - 1 && (
              <span className="pipeline-arrow" aria-hidden="true">→</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default Pipeline
