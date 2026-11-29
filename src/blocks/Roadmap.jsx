import { REPO, ROADMAP } from '../content/site'
import ArrowIcon from '../components/ArrowIcon'

function Roadmap() {
  return (
    <section className="section section--split shell section--band section--band-mist" id="roadmap">
      <div className="roadmap-copy" data-reveal>
        <h2>Plans for the future</h2>
        <p className="section-lead">
          Framyr is a course project under active development. The core
          — scanner, parser, scoped interpreter, HTML generation — works today.
          These are the next edges.
        </p>
        <a className="text-link" href={`${REPO}/issues`} target="_blank" rel="noreferrer">
          Follow the issue tracker
          <ArrowIcon size={16} />
        </a>
      </div>
      <ol className="roadmap-list" data-reveal>
        {ROADMAP.map((item, index) => (
          <li key={item}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {item}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Roadmap
