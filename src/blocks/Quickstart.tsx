import { CLONE_OUTPUT, CLONE_STEPS, COMMANDS, EXTENSION_COMMAND } from '../content/site'
import CopyButton from '../components/CopyButton'

function Quickstart() {
  return (
    <section className="section shell" id="start">
      <div className="start-grid">
        <div className="section-head section-head--left" data-reveal>
          <h2>Start framing your projects</h2>
          <p className="section-lead">
            Framyr builds with Cargo and runs on the stable Rust toolchain.
            Clone the interpreter, build the binary, and start coding.
          </p>
        </div>

        <div className="terminal" data-reveal>
          <div className="terminal-bar">
            <span className="code-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>bash</span>
            <CopyButton text={CLONE_STEPS.join('\n')} />
          </div>
          <pre className="terminal-body">
            {CLONE_STEPS.map((step) => (
              <span className="terminal-line" key={step}>
                <span className="prompt">$</span> {step}
              </span>
            ))}
            <span className="terminal-line terminal-out">{CLONE_OUTPUT}</span>
          </pre>
          <p className="terminal-note">Requires Rust, Cargo, and Bash.</p>
          <p className="terminal-note">
            Optional editor support: <code>{EXTENSION_COMMAND}</code>
          </p>
        </div>
      </div>

      <div className="command-table" data-reveal>
        {COMMANDS.map(([cmd, description]) => (
          <div className="command-row" key={cmd}>
            <code>{cmd}</code>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Quickstart
