import { Link } from 'react-router-dom'
import Reveal, { Eyebrow } from './Reveal'
import OptimizedImage from './OptimizedImage'
import { sectors } from '../data/site'

// Sector -> related project for the Sectors page links.
const sectorProjects = {
  'Health systems': 'ampath',
  'Education and TVET': 'kefep',
  'Agriculture, fisheries and food systems': 'laq-aquaculture',
  'Financial inclusion and enterprise': 'easetrade',
  'Humanitarian and refugee programmes': 'spark',
  'Gender, youth and inclusion': 'amahoro',
  'Climate resilience and WASH': 'laq-aquaculture',
}

export function SectorsContent({ showHeader = true, linkTo = '/sectors' }) {
  return (
    <div className="wrap">
      {showHeader && (
        <div className="sec-head">
          <Reveal>
            <Eyebrow>Sectors we serve</Eyebrow>
            <h2>
              Seven sectors, <em>deep contextual expertise</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <div className="right">
              Our Founder has worked on programmes across health, education,
              agriculture, finance, humanitarian response, inclusion and
              climate resilience in seven African countries.
            </div>
          </Reveal>
        </div>
      )}
      <Reveal stagger className="sec-grid">
        {sectors.map((s) => {
          const to =
            linkTo === 'projects'
              ? `/projects/${sectorProjects[s.title] || 'easetrade'}`
              : linkTo
          return (
            <Link key={s.num} to={to} className="sec-tile">
              <div className="bg">
                <OptimizedImage
                  src={s.img}
                  alt={s.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="content">
                <h3>{s.title}</h3>
              </div>
            </Link>
          )
        })}
        <div className="sec-extra-tile">
          <h3>Working across sectors?</h3>
          <p>
            Many of our assignments span multiple sectors. Tell us what you
            are trying to achieve and we will scope the right specialists.
          </p>
          <Link to="/contact">Talk to us →</Link>
        </div>
      </Reveal>
    </div>
  )
}

/** Full section wrapper - used on the home page. */
export default function SectorsGrid() {
  return (
    <section className="sectors" id="sectors">
      <SectorsContent />
    </section>
  )
}
