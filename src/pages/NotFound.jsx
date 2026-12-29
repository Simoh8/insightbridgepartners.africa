import { Link } from 'react-router-dom'
import { Button } from '../components/Reveal'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found — Insight Bridge Partners')
  return (
    <div className="notfound">
      <div>
        <div className="code">404</div>
        <h1>Page not found</h1>
        <p>
          The page you are looking for has moved or never existed. Let's get you
          back to solid ground.
        </p>
        <Button to="/">Back to home</Button>
        <div style={{ marginTop: 18 }}>
          <Link
            to="/contact"
            style={{ color: 'var(--gold-soft)', fontSize: 14, letterSpacing: '0.06em' }}
          >
            Or contact us →
          </Link>
        </div>
      </div>
    </div>
  )
}
