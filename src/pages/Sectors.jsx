import Reveal, { Eyebrow, PageHero } from '../components/Reveal'
import { SectorsContent } from '../components/SectorsGrid'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import { images } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

function SectorNote() {
  return (
    <section style={{ background: 'var(--white)' }}>
      <div className="wrap">
        <div style={{ maxWidth: 860, margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <Eyebrow>Cross-sectoral expertise</Eyebrow>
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
              Complex mandates need <em style={{ color: 'var(--gold)' }}>the right specialists</em>
            </h2>
            <p
              style={{
                color: 'var(--slate)',
                fontSize: 17,
                lineHeight: 1.85,
                maxWidth: 720,
                margin: '0 auto',
              }}
            >
              Our Founder has worked on programmes across seven sectors in
              seven African countries. Each sector tile links to a related
              project so you can see the evidence behind the claim.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Sectors() {
  usePageTitle('Sectors — Insight Bridge Partners')
  return (
    <>
      <PageHero
        eyebrow="Sectors we serve"
        title="Cross-sectoral expertise for <em>complex mandates</em>"
        subtitle="Seven sectors where our Founder has hands-on programme experience, from health and education to agriculture, finance, humanitarian response, inclusion and climate resilience."
        image={images.sectors.climate.src}
      />
      <section className="sectors">
        <SectorsContent showHeader={false} linkTo="projects" />
      </section>
      <SectorNote />
      <ApproachSteps />
      <CTASection />
    </>
  )
}
