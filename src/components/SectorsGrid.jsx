import { Link } from 'react-router-dom'
import Reveal, { Eyebrow } from './Reveal'
import OptimizedImage from './OptimizedImage'
import { sectors, images } from '../data/site'

export function SectorsContent({ showHeader = true }) {
  return (
    <div className="wrap">
      {showHeader && (
        <div className="sec-head">
          <Reveal>
            <Eyebrow>Sectors we serve</Eyebrow>
            <h2>
              Fourteen sectors, <em>one multidisciplinary team</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <div className="right">
              Our multidisciplinary approach with 17+ years of specialist
              experience allows us to respond to complex assignments requiring
              expertise across multiple sectors.
            </div>
          </Reveal>
        </div>
      )}
      <Reveal stagger className="sec-grid">
        {sectors.map((s, i) => {
          const sectorImg = images.sectors[Object.keys(images.sectors)[i]]
          return (
            <Link
              key={s.num}
              to="/sectors"
              className={`sec-tile${i === 0 ? ' wide' : ''}`}
            >
              <div className="bg">
                <OptimizedImage
                  src={s.img}
                  srcset={sectorImg?.srcset}
                  alt={s.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
              </div>
              <span className="idx">{s.num}</span>
              <div className="content">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Link>
          )
        })}
        <div className="sec-extra-tile">
          <h3>Working across sectors?</h3>
          <p>
            Many of our assignments span multiple sectors. With 17+ years of
            specialist experience, tell us what you are trying to achieve and
            we will scope a multidisciplinary team that fits.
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
