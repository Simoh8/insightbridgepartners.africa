import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Reveal, { Eyebrow, Button } from '../components/Reveal'
import { ServicesHead, ServicesList } from '../components/ServicesSection'
import SectorsGrid from '../components/SectorsGrid'
import ApproachSteps from '../components/ApproachSteps'
import ClientsBlock from '../components/ClientsBlock'
import ImpactStrip from '../components/ImpactStrip'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { about, images, site } from '../data/site'

function HomeHero() {
  const imgRef = useRef(null)

  useEffect(() => {
    let raf = null
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = null
        if (imgRef.current) {
          const p = Math.min(window.scrollY * 0.35, 200)
          imgRef.current.style.transform = `translateY(${p}px) scale(1.1)`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div
          className="img"
          ref={imgRef}
          style={{ backgroundImage: `url(${images.hero.src})` }}
        />
      </div>
      <div className="hero-inner">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow">
                <span className="line" />
                Multisectoral consultancy with 17+ years of specialist expertise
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
              <p className="hero-sub">
                {site.legalName} brings 17+ years of specialist expertise to
                complex mandates across public and private sectors. From
                end-to-end strategy development and implementation for private
                sector clients, to large-scale public sector programmes and
                multi-country development initiatives, we bridge evidence and
                decision-making to deliver measurable, sustainable results.
              </p>
              <div className="hero-ctas">
                <Button to="/contact">Start a conversation</Button>
                <Button to="/services" variant="ghost" arrow={false}>
                  Explore our work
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
              alt="Evidence-led collaboration across African contexts"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="tag-card">
              <div className="k">Evidence → Strategy</div>
              <div className="v">
                Connecting insight with the decisions that drive measurable
                results.
              </div>
            </div>
          </Reveal>
          <div className="who-text">
            <Reveal variant="right">
              <Eyebrow>Who we are</Eyebrow>
              <h2>
                Bridging evidence and <em>decision-making</em>
              </h2>
              <p className="lead">
                {about.intro}
              </p>
              <p>{about.partners}</p>
              <p>{about.approach}</p>
              <p>
                <strong style={{ color: 'var(--navy)' }}>{about.focus}</strong>
                with multidisciplinary teams bringing 17+ years of
                hands-on specialist experience across programme management,
                MERL, strategy, research, capacity building and private-sector
                advisory.
              </p>
              <div className="who-meta">
                <div className="m">
                  <div className="k">Multisectoral</div>
                  <div className="v">06 service areas</div>
                </div>
                <div className="m">
                  <div className="k">Evidence-driven</div>
                  <div className="v">Research &amp; MERL</div>
                </div>
                <div className="m">
                  <div className="k">Pan-African</div>
                  <div className="v">Kenya to international</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <ServicesHead />
        <ServicesList />
        <Reveal style={{ marginTop: 50 }}>
          <Link
            to="/services"
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
            }}
          >
            View all services in detail →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <WhoWeAre />
      <ServicesSection />
      <SectorsGrid />
      <ApproachSteps />
      <ClientsBlock />
      <ImpactStrip />
      <CTASection />
    </>
  )
}
