import { Link } from 'react-router-dom'
import Reveal, { Eyebrow } from './Reveal'
import OptimizedImage from './OptimizedImage'
import { projects, featuredProjectIds } from '../data/site'

const featured = featuredProjectIds
  .map((id) => projects.find((p) => p.id === id))
  .filter(Boolean)

/** Three large proof cards on the landing page - each opens its project page. */
export default function FeaturedProjects() {
  return (
    <section className="featured">
      <div className="wrap">
        <div className="featured-head">
          <Reveal>
            <Eyebrow>Selected work</Eyebrow>
            <h2>
              Proof, not <em>promises</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <p>
              A selection of assignments led by our Founder, including work
              delivered through partner firms and in previous roles.
            </p>
            <Link to="/projects" className="featured-all">
              Explore all projects →
            </Link>
          </Reveal>
        </div>
        <Reveal stagger className="featured-grid">
          {featured.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="featured-card">
              <div className="bg">
                <OptimizedImage
                  src={p.img}
                  alt={p.title}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="content">
                <div className="meta">
                  <span>{p.client}</span>
                  <span>{p.location}</span>
                </div>
                <h3>{p.title}</h3>
                {p.cardQuestion && <p className="question">{p.cardQuestion}</p>}
                {p.cardResult && <p className="result">{p.cardResult}</p>}
                <span className="open">View project →</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
