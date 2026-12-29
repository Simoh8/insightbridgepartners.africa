import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal, { Eyebrow, PageHero } from '../components/Reveal'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { projects, u } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

export function ProjectCard({ project, index }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Reveal stagger className="project-card" key={project.id} style={{ animationDelay: `${index * 60}ms` }}>
      <Link to={`/projects/${project.id}`} className="project-visual">
        <div className="project-img-wrapper">
          <OptimizedImage
            src={project.img}
            alt={project.title}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
          <div className="project-overlay">
            <span className="project-num">{project.num}</span>
          </div>
        </div>
      </Link>
      <div className="project-content">
        <div className="project-meta">
          <span className="project-client">{project.client}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <h3>
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <div className="project-location">
          <span className="location-icon">◈</span>
          {project.location}
        </div>
        <p className="project-role">{project.role}</p>
        <p className="project-desc">{project.desc}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        {isExpanded && (
          <div className="project-outcomes expanded">
            <h4>Key Outcomes</h4>
            <p>{project.outcomes}</p>
          </div>
        )}

        <div className="project-actions">
          <Link to={`/projects/${project.id}`} className="expand-btn as-link">
            View project →
          </Link>
          <button
            className="expand-btn as-ghost"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Hide outcomes' : 'Key outcomes'}
          </button>
        </div>
      </div>
    </Reveal>
  )
}

function StatsBanner() {
  return (
    <section className="stats-banner">
      <div className="wrap">
        <Reveal className="stats-grid">
          <div className="stat-item">
            <div className="stat-num">8</div>
            <div className="stat-label">Featured Projects</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">USD 5M+</div>
            <div className="stat-label">Portfolio Value</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">7</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">50+</div>
            <div className="stat-label">CBOs & SMEs Supported</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProjectFilters({ activeFilter, setActiveFilter }) {
  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'programme', label: 'Programme Management' },
    { id: 'merl', label: 'MERL & Evaluation' },
    { id: 'strategy', label: 'Strategy & Advisory' },
    { id: 'humanitarian', label: 'Humanitarian' },
  ]

  return (
    <div className="project-filters">
      {filters.map((filter) => (
        <button
          key={filter.id}
          className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
          onClick={() => setActiveFilter(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default function Projects() {
  usePageTitle('Projects — Insight Bridge Partners')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter)

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Featured <em>Projects</em>"
        subtitle="A selection of assignments led by our Founder, including work delivered through partner firms and in previous roles."
        image={u('photo-1460925895917-afdab827c52f', 1600)}
      />
      <StatsBanner />
      <section className="projects-section">
        <div className="wrap">
          <Reveal>
            <Eyebrow>Portfolio</Eyebrow>
            <h2
              style={{
                fontFamily: 'var(--serif)',
                fontWeight: 700,
                fontSize: 'clamp(30px,3.6vw,46px)',
                lineHeight: 1.12,
                color: 'var(--navy)',
                letterSpacing: '-0.015em',
                margin: '22px 0 26px',
              }}
            >
              Making <em style={{ color: 'var(--gold)' }}>measurable impact</em>
            </h2>
            <p style={{ color: 'var(--slate)', fontSize: 16, lineHeight: 1.85, maxWidth: 720 }}>
              Our portfolio reflects 17+ years of hands-on experience across complex,
              multi-stakeholder mandates in African and international markets. From
              longitudinal impact tracking and multi-country programme management to
              corporate strategy development and humanitarian programming, we deliver
              evidence-based results that stand up to scrutiny.
            </p>
          </Reveal>
          <ProjectFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.id} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <Reveal style={{ textAlign: 'center', padding: '60px 0', color: 'var(--slate)' }}>
              <p>No projects found in this category.</p>
            </Reveal>
          )}
        </div>
      </section>
      <ApproachSteps />
      <CTASection />
    </>
  )
}
