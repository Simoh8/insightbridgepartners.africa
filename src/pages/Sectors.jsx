import Reveal, { Eyebrow, PageHero } from '../components/Reveal'
import { SectorsContent } from '../components/SectorsGrid'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import { images } from '../data/site'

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
              Complex mandates need <em style={{ color: 'var(--gold)' }}>multidisciplinary teams</em>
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
              IBP provides cross-sectoral expertise and solutions across fourteen
              sectors with 17+ years of specialist experience. Our multidisciplinary
              approach allows us to respond to complex assignments requiring
              expertise across multiple sectors, combining deep sector insight with
              the rigour of evidence-based consulting and the practical wisdom of
              hands-on implementation.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Sectors() {
  return (
    <>
      <PageHero
        eyebrow="Sectors we serve"
        title="Cross-sectoral expertise for <em>complex mandates</em>"
        subtitle="IBP delivers across fourteen sectors with 17+ years of specialist experience, from agriculture and financial services to climate, health, technology and public sector."
        image={images.sectors.inclusion.src}
      />
      <section className="sectors">
        <SectorsContent showHeader={false} />
      </section>
      <SectorNote />
      <ApproachSteps />
      <CTASection />
    </>
  )
}
