import Reveal, { Eyebrow, Button, PageHero } from '../components/Reveal'
import ApproachSteps from '../components/ApproachSteps'
import CTASection from '../components/CTASection'
import OptimizedImage from '../components/OptimizedImage'
import { images, services } from '../data/site'

function ServiceDetail({ s }) {
  return (
    <div className="card" id={`service-${s.num}`}>
      <span className="num">
        Service Area {s.num}
      </span>
      <h3>{s.title}</h3>
      <p>{s.desc}</p>
      <ul>
        {s.items.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </div>
  )
}

function ServiceCards() {
  return (
    <section>
      <div className="wrap">
        <Reveal stagger className="grid-2">
          {services.map((s) => (
            <ServiceDetail key={s.num} s={s} />
          ))}
        </Reveal>
        <Reveal style={{ marginTop: 56, textAlign: 'center' }}>
          <Button to="/contact">Discuss your requirements</Button>
        </Reveal>
      </div>
    </section>
  )
}

function Multidisciplinary() {
  return (
    <section style={{ background: 'var(--ivory)' }}>
      <div className="wrap">
        <div className="feature">
          <Reveal className="feature-img">
            <OptimizedImage
              src={images.strategy.src}
              srcset={images.strategy.srcset}
              alt="Evidence-driven strategy in African development contexts"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <span className="frame" />
          </Reveal>
          <Reveal variant="right" className="feature-text">
            <Eyebrow>Integrated delivery</Eyebrow>
            <h2>
              One consultancy, <em>end-to-end support</em>
            </h2>
            <p>
              Most complex assignments do not fit neatly into a single service
              line. IBP's integrated model means your programme management,
              MERL, strategy and capacity work is delivered by one team that
              shares context, data and accountability, bringing 17+ years of
              specialist experience to bear on your most challenging mandates.
            </p>
            <p>
              You get a single point of responsibility, multidisciplinary
              expertise on tap with 17+ years of hands-on practitioner
              experience, and reporting that connects activity to outcomes, from
              inception to close-out and beyond.
            </p>
            <ul className="check-list">
              <li>
                <div>
                  Single integrated team<span> across all six service areas</span>
                </div>
              </li>
              <li>
                <div>
                  Flexible specialist access<span> when mandates demand it</span>
                </div>
              </li>
              <li>
                <div>
                  Quality, accountability<span> and measurable results</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Core service areas"
        title="Six disciplines, <em>one evidence-led partner</em>"
        subtitle="Strategic advisory, programme management, research, monitoring evaluation and learning, organisational development and business advisory, designed around measurable results with 17+ years of specialist expertise."
        image={images.aboutTeam.src}
      />
      <ServiceCards />
      <Multidisciplinary />
      <ApproachSteps />
      <CTASection />
    </>
  )
}
