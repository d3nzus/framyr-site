function PreviewCard() {
  return (
    <div
      className="preview-card"
      role="img"
      aria-label="Rendered preview of program.html: a landing hero that says A new way to frame your GUI, with Get started and Read the docs buttons"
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
        <div className="preview-page">
          <span className="preview-heading">
            <span>A new way to </span>
            <span>frame your GUI</span>
          </span>
          <p className="preview-copy">Framyr is an imperative GUI language made in Rust.</p>
          <div className="preview-actions">
            <span className="preview-button preview-button--primary">Get started</span>
            <span className="preview-button preview-button--ghost">Read the docs</span>
          </div>
        </div>
      </div>
      <div className="preview-output" aria-hidden="true">
        <span className="preview-output-label">render</span>
        <code>program.html</code>
        <span className="preview-output-status">
          <i />
          written
        </span>
      </div>
    </div>
  )
}

export default PreviewCard
