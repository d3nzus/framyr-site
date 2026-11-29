import { DEMO_OUTPUT, DEMO_SOURCE } from '../content/site'
import ArrowIcon from '../components/ArrowIcon'
import CodeCard from '../components/CodeCard'

function Overview() {
  return (
    <section className="section section--full section--band section--band-mist" id="overview">
      <div className="section-head" data-reveal>
        <h2>A new way to create your UI</h2>
        <p className="section-lead">
          Framyr is a GUI-engine DSL made in compliance with CMSC 124: Design and Implementation of Programming Languages.
          It parses a <code>.fmyr</code> file and compiles to <code>html</code>.
        </p>
      </div>

      <div className="demo-split" data-reveal>
        <CodeCard code={DEMO_SOURCE} file="program.fmyr" />
        <div className="demo-flow" aria-hidden="true">
          <span className="demo-flow-icon"><ArrowIcon size={18} /></span>
          <span className="demo-flow-label">renders</span>
        </div>
        <CodeCard code={DEMO_OUTPUT} file="program.html" lang="html" tone="paper" />
      </div>
    </section>
  )
}

export default Overview
