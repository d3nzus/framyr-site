import { CREATORS, MARK, PROJECT_LINKS, YEAR } from '../content/site'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-brand">
          <span className="brand-mark brand-mark--footer">
            <img src={MARK} alt="" />
          </span>
          <div>
            <p className="footer-name">framyr</p>
            <p className="footer-line">An imperative DSL for GUI construction. Built in Rust.</p>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <p className="footer-head">Project</p>
            {PROJECT_LINKS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
          <div>
            <p className="footer-head">Creators</p>
            {CREATORS.map((creator) => (
              <a key={creator.href} href={creator.href} target="_blank" rel="noreferrer">
                {creator.name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>Framyr. Made in compliance with CMSC124: Design and Implementation of Programming Languages.</p>
        <p>© {YEAR} Framyr</p>
      </div>
    </footer>
  )
}

export default Footer
