import { Link } from 'react-router-dom'
import Reveal, { Eyebrow, Button } from '../components/Reveal'
import ServiceCards from '../components/ServiceCards'
import SectorsGrid from '../components/SectorsGrid'
import ApproachSteps from '../components/ApproachSteps'
import PartnersBand from '../components/PartnersBand'
import NumbersStrip from '../components/NumbersStrip'
import FeaturedProjects from '../components/FeaturedProjects'
import AfricaMap from '../components/AfricaMap'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { about, founderStatement, images, site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

function HomeHero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        {images.hero.slides.map((src, i) => (
          <div
            key={src}
            className="hero-slide"
            style={{
              backgroundImage: `url(${src})`,
              animationDelay: `${i * 4}s`,
            }}
          />
        ))}
      </div>
      <div className="hero-inner">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow">
                <span className="line" />
                {site.tagline}
              </span>
              <h1 className="hero-title">
                <span className="line-w">
                  <span>Turning evidence</span>
                </span>
                <span className="line-w">
                  <span>
                    into <em>strategy.</em>
                  </span>
                </span>
                <span className="line-w">
                  <span>Strategy into results.</span>
                </span>
              </h1>
            </div>
            <div className="hero-side">
              <p className="hero-sub hero-mandate">{site.mandate}</p>
              <div className="hero-ctas">
                <Button to="/projects">See our work</Button>
                <Button to="/contact" variant="ghost" arrow={false}>
                  Talk to us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-cue">
        <span>Scroll</span>
        <span className="bar" />
      </div>
    </section>
  )
}

function WhoWeAre() {
  return (
    <section className="who" id="who">
      <div className="wrap">
        <div className="who-grid">
          <Reveal variant="left" className="who-visual">
            <OptimizedImage
              className="main"
              src={images.who.src}
              srcset={images.who.srcset}
              alt="A professional at work - stock photography"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="tag-card">
              <div className="k">Founded 2025</div>
              <div className="v">
                On {site.founder.name}&apos;s 17+ years of hands-on experience
                across African and international markets.
              </div>
            </div>
          </Reveal>
          <div className="who-text">
            <Reveal variant="right">
              <Eyebrow>Who we are</Eyebrow>
              <h2>
                A young firm, <em>senior experience</em>
              </h2>
              <blockquote className="founder-quote">
                {founderStatement}
              </blockquote>
              <p>{about.partners}</p>
              <p>
                <strong style={{ color: 'var(--navy)' }}>{about.focus}</strong>
              </p>
              <Link to="/about" className="meet-founder">
                Meet the Founder →
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Evidence → Strategy → Results flow with icons. */
function FlowStrip() {
  const steps = [
    {
      label: 'Evidence',
      ic: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" strokeLinecap="round" /></svg>
      ),
    },
    {
      label: 'Strategy',
      ic: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2z" strokeLinejoin="round" /></svg>
      ),
    },
    {
      label: 'Results',
      ic: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" /></svg>
      ),
    },
  ]
  return (
    <div className="flow-strip">
      {steps.map((s, i) => (
        <span className="flow-step" key={s.label}>
          {i > 0 && <span className="flow-arrow">→</span>}
          <span className="flow-ic">{s.ic}</span>
          {s.label}
        </span>
      ))}
    </div>
  )
}

export default function Home() {
  usePageTitle('Insight Bridge Partners — Turning evidence into strategy. Strategy into results.')
  return (
    <>
      <HomeHero />
      <NumbersStrip />
      <FlowStrip />
      <WhoWeAre />
      <FeaturedProjects />
      <ServiceCards />
      <SectorsGrid />
      <AfricaMap />
      <PartnersBand />
      <ApproachSteps compact />
      <CTASection />
    </>
  )
}
