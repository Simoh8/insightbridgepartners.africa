import { Link, useParams } from 'react-router-dom'
import Reveal, { Eyebrow, PageHero, Button } from '../components/Reveal'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { projects } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)
  usePageTitle(project ? `${project.title} — Insight Bridge Partners` : 'Projects — Insight Bridge Partners')

  if (!project) {
    return (
      <section style={{ padding: '160px 0', textAlign: 'center' }}>
        <div className="wrap">
          <h1>Project not found</h1>
          <p style={{ margin: '16px 0 32px', color: 'var(--slate)' }}>
            The project you are looking for does not exist.
          </p>
          <Button to="/projects">Back to projects</Button>
        </div>
      </section>
    )
  }

  const others = projects.filter((p) => p.id !== id).slice(0, 3)

  return (
    <>
      <PageHero
        eyebrow={project.sector}
        title={project.title}
        subtitle={`${project.client} · ${project.location} · ${project.year}`}
        image={project.img}
      />
      <section>
        <div className="wrap project-detail">
          <Reveal>
            <Link to="/projects" className="back-link">
              ← All projects
            </Link>
            <div className="pd-meta">
              <span className="pd-chip">{project.client}</span>
              <span className="pd-chip">{project.location}</span>
              <span className="pd-chip">{project.year}</span>
              {project.metric && <span className="pd-chip pd-chip-gold">{project.metric}</span>}
            </div>
            <p className="pd-role">{project.role}</p>
            <p className="pd-desc">{project.desc}</p>

            <div className="pd-outcomes">
              <h3>Key outcomes</h3>
              <p>{project.outcomes}</p>
            </div>

            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ background: 'var(--ivory)' }}>
        <div className="wrap">
          <Reveal>
            <Eyebrow>More work</Eyebrow>
            <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 'clamp(26px,3vw,40px)', color: 'var(--navy)', margin: '18px 0 34px' }}>
              Other assignments
            </h2>
          </Reveal>
          <Reveal stagger className="pd-related">
            {others.map((p) => (
              <Link key={p.id} to={`/projects/${p.id}`} className="pd-related-card">
                <OptimizedImage src={p.img} alt={p.title} sizes="(max-width: 768px) 100vw, 33vw" loading="lazy" />
                <div className="pd-related-body">
                  <span className="pd-related-client">{p.client}</span>
                  <h4>{p.title}</h4>
                </div>
              </Link>
            ))}
          </Reveal>
          <Reveal style={{ marginTop: 40 }}>
            <Button to="/contact" variant="dark">Discuss a similar mandate</Button>
          </Reveal>
        </div>
      </section>
      <CTASection />
    </>
  )
}
