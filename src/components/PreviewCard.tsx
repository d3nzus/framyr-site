function PreviewCard() {
  return (
    <div
      className="preview-card"
      role="img"
      aria-label="Rendered preview of program.html: a Today's tasks page with two task rows, an input, and an Add button"
    >
      <div className="preview-bar" aria-hidden="true">
        <span className="code-dots">
          <i /> <i /> <i />
        </span>
        <span className="preview-address">
          <span className="preview-globe" />
          program.html
        </span>
        <span className="preview-live">live</span>
      </div>
      <div className="preview-stage" aria-hidden="true">
        <span className="preview-glow preview-glow--salmon" />
        <span className="preview-glow preview-glow--blue" />
        <div className="preview-page preview-page--app">
          <span className="preview-heading">
            <span>Today&apos;s </span>
            <span>tasks</span>
          </span>
          <p className="preview-copy">A short list for Monday.</p>
          <div className="preview-tasks">
            <span className="preview-task">
              <span className="preview-check preview-check--done" />
              Ship the docs
            </span>
            <span className="preview-task">
              <span className="preview-check" />
              Style the cards
            </span>
          </div>
          <div className="preview-form">
            <span className="preview-input">Add a task</span>
            <span className="preview-button preview-button--primary">Add</span>
          </div>
        </div>
      </div>
      <div className="preview-output" aria-hidden="true">
        <span className="preview-output-label">output</span>
        <code>program.html</code>
        <span className="preview-output-status">
          <i />
          rendered
        </span>
      </div>
    </div>
  )
}

export default PreviewCard
