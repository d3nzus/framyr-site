import { OVERVIEW_OUTPUT, OVERVIEW_SOURCE } from '../content/site'
import ArrowIcon from '../components/ArrowIcon'
import CodeCard from '../components/CodeCard'
import PreviewCard from '../components/PreviewCard'

function Overview() {
  return (
    <section className="section section--full section--band section--band-mist" id="overview">
      <div className="section-head" data-reveal>
        <h2>A new way to create your UI</h2>
        <p className="section-lead">
          Framyr is a GUI-engine DSL made in compliance with CMSC 124: Design and Implementation of Programming Languages.
          It parses a <code>.fmyr</code> file, compiles it into <code>html</code>, and renders the markup as a UI.
        </p>
      </div>

      <div className="demo-split" data-reveal>
        <CodeCard code={OVERVIEW_SOURCE} file="program.fmyr" />
        <div className="demo-flow" aria-hidden="true">
          <span className="demo-flow-icon"><ArrowIcon size={18} /></span>
          <span className="demo-flow-label">compiles into</span>
        </div>
        <CodeCard code={OVERVIEW_OUTPUT} file="program.html" lang="html" tone="paper" />
        <div className="demo-flow demo-flow--render" aria-hidden="true">
          <span className="demo-flow-icon"><ArrowIcon size={18} /></span>
          <span className="demo-flow-label">renders into</span>
        </div>
        <PreviewCard />
      </div>
    </section>
  )
}

export default Overview
