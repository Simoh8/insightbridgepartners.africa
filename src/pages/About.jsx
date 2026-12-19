import { Link } from 'react-router-dom'
import Reveal, { Eyebrow, Button, PageHero } from '../components/Reveal'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { about, images, services, whyPartner } from '../data/site'

function AboutContent() {
  return (
    <section>
      <div className="wrap">
        <div className="feature">
          <Reveal className="feature-img">
            <OptimizedImage
              src={images.aboutCity.src}
              srcset={images.aboutCity.srcset}
              alt="Nairobi city centre - IBP's home market"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="frame" />
          </Reveal>
          <Reveal variant="right" className="feature-text">
            <Eyebrow>About us</Eyebrow>
            <h2>
              Decades of specialist expertise, <em>measurable results</em>
            </h2>
            <p>{about.intro}</p>
            <p>{about.partners}</p>
            <p>{about.approach}</p>
            <p>
              <strong style={{ color: 'var(--navy)' }}>{about.focus}</strong>
            </p>
            <ul className="check-list">
              <li>
                <div>
                  Strategic advisory, programme management, research, MERL,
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
              <p>{s.desc}</p>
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
              Our multidisciplinary model gives clients flexible access to the
              right expertise at the right time, with 17+ years of specialist
              experience, backed by the accountability of a single, integrated
              consultancy.
            </p>
          </Reveal>
          <Reveal variant="right">
            <ul className="check-list">
              {whyPartner.map((w) => (
                <li key={w}>
                  <div>{w}</div>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 30 }}>
              <Link
                to="/contact"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}
              >
                Start a conversation →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="17+ years of specialist expertise, <em>measurable results</em>"
        subtitle="Insight Bridge Partners Ltd (IBP) - 17+ years of hands-on experience across programme management, MERL, strategy, research, organisational development and private sector advisory."
        image={images.aboutField.src}
      />
      <AboutContent />
      <ServiceAreas />
      <ApproachSteps />
      <WhyPartner />
      <CTASection />
    </>
  )
}
