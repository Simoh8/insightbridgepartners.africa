import { Link } from 'react-router-dom'
import Reveal, { Eyebrow, Button, PageHero } from '../components/Reveal'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { about, founderStatement, images, projects, services, site, whyPartner } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

function Mandate() {
  return (
    <section className="mandate-section">
      <div className="wrap">
        <Reveal className="mandate-block">
          <p>{site.mandate}</p>
        </Reveal>
      </div>
    </section>
  )
}

function Founder() {
  return (
    <section>
      <div className="wrap">
        <div className="feature founder-feature">
          <Reveal className="feature-img founder-photo">
            <div className="founder-monogram" aria-label={`${site.founder.name} - photo coming soon`}>
              {site.founder.initials}
            </div>
          </Reveal>
          <Reveal variant="right" className="feature-text">
            <Eyebrow>The Founder</Eyebrow>
            <h2>
              {site.founder.name}, <em>{site.founder.role}</em>
            </h2>
            <blockquote className="founder-quote">{founderStatement}</blockquote>
            <p>
              {about.intro}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function AboutContent() {
  return (
    <section style={{ background: 'var(--ivory)' }}>
      <div className="wrap">
        <div className="feature flip">
          <Reveal className="feature-img">
            <OptimizedImage
              src={images.aboutCity.src}
              srcset={images.aboutCity.srcset}
              alt="Evidence and analysis - IBP's working method"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="frame" />
          </Reveal>
          <Reveal variant="right" className="feature-text">
            <Eyebrow>About us</Eyebrow>
            <h2>
              Founded on <em>senior experience</em>
            </h2>
            <p>{about.partners}</p>
            <p>{about.approach}</p>
            <p>
              <strong style={{ color: 'var(--navy)' }}>{about.focus}</strong>
            </p>
            <ul className="check-list">
              <li>
                <div>
                  Strategy, programme management, research, MERL,
                  <span> organisational development &amp; business advisory</span>
                </div>
              </li>
              <li>
                <div>
                  Evidence-based insights, strategic thinking, technical
                  expertise<span> and practical implementation support</span>
                </div>
              </li>
              <li>
                <div>
                  Complex challenges, unlocked opportunities<span>
                    {' '} - measurable impact</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function FounderTimeline() {
  const roles = [...projects]
    .sort((a, b) => b.year.localeCompare(a.year))
    .map((p) => ({
      year: p.year,
      title: p.title,
      sector: p.sector,
      role: p.role,
    }))
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <Eyebrow>Experience timeline</Eyebrow>
          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontWeight: 700,
              fontSize: 'clamp(30px,3.6vw,46px)',
              lineHeight: 1.12,
              color: 'var(--navy)',
              letterSpacing: '-0.015em',
              margin: '22px 0 40px',
            }}
          >
            The Founder&apos;s main roles <em style={{ color: 'var(--gold)' }}>and assignments</em>
          </h2>
        </Reveal>
        <Reveal className="timeline">
          {roles.map((r) => (
            <div className="timeline-item" key={r.title}>
              <div className="tl-year">{r.year}</div>
              <h4>{r.title}</h4>
              <p>
                {r.sector} - {r.role}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function ServiceAreas() {
  return (
    <section style={{ background: 'var(--ivory)' }}>
      <div className="wrap">
        <Reveal>
          <Eyebrow>What we do</Eyebrow>
          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontWeight: 700,
              fontSize: 'clamp(30px,3.6vw,46px)',
              lineHeight: 1.12,
              color: 'var(--navy)',
              letterSpacing: '-0.015em',
              margin: '22px 0 50px',
            }}
          >
            Six core service <em style={{ color: 'var(--gold)' }}>areas</em>
          </h2>
        </Reveal>
        <Reveal stagger className="grid-2">
          {services.map((s) => (
            <div className="card" key={s.num}>
              <span className="num">
                {s.num} - {s.tags}
              </span>
              <h3>{s.title}</h3>
              <p>{s.card} {s.desc}</p>
            </div>
          ))}
        </Reveal>
        <Reveal style={{ marginTop: 44, textAlign: 'center' }}>
          <Button to="/services">Explore all services →</Button>
        </Reveal>
      </div>
    </section>
  )
}

function WhyPartner() {
  return (
    <section>
      <div className="wrap">
        <div className="why-grid">
          <Reveal>
            <Eyebrow>Why partner with IBP?</Eyebrow>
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
              Built for <em style={{ color: 'var(--gold)' }}>complex mandates</em>
            </h2>
            <p style={{ color: 'var(--slate)', fontSize: 16, lineHeight: 1.85 }}>
              Our Founder brings 17+ years of specialist experience, supported
              by associate specialists chosen to fit the work - the
              accountability of a single, integrated consultancy.
            </p>
            <div style={{ marginTop: 30 }}>
              <Link
                to="/projects"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--navy)',
                }}
              >
                See our work →
              </Link>
            </div>
          </Reveal>
          <Reveal variant="right">
            <ul className="check-list">
              {whyPartner.map((w) => (
                <li key={w}>
                  <div>{w}</div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  usePageTitle('About — Insight Bridge Partners')
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Founded on <em>17+ years of experience</em>"
        subtitle={site.mandate}
        image={images.aboutField.src}
      />
      <Mandate />
      <Founder />
      <AboutContent />
      <FounderTimeline />
      <ServiceAreas />
      <ApproachSteps />
      <WhyPartner />
      <CTASection />
    </>
  )
}
