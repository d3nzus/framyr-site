import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="page-head shell">
      <p className="page-eyebrow">404</p>
      <h1>This page is not part of the frame</h1>
      <p className="section-lead">
        The address you followed does not exist.
      </p>
      <p className="page-actions">
        <Link className="button" to="/">Back to the homepage</Link>
        <Link className="button button--outline" to="/docs">Read the docs</Link>
      </p>
    </section>
  )
}

export default NotFound
