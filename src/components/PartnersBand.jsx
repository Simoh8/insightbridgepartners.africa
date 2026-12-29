import Reveal, { Eyebrow } from './Reveal'
import { organisations, site } from '../data/site'

const GROUPS = [
  { label: 'Consultancy assignments', items: organisations.consultancy },
  { label: 'Previous roles', items: organisations.roles },
  { label: 'Funders of those programmes', items: organisations.funders },
]

function MarqueeRow({ items }) {
  // Duplicate the list so the CSS marquee loops seamlessly.
  const row = [...items, ...items]
  return (
    <div className="partner-marquee">
      <div className="partner-track">
        {row.map((name, i) => (
          <span className="partner-name" key={`${name}-${i}`}>
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

/** "Organisations our Founder has worked with" - logo band placeholder (text wordmarks until logo files arrive). */
export default function PartnersBand() {
  return (
    <section className="partners">
      <div className="wrap">
        <Reveal>
          <Eyebrow>Track record</Eyebrow>
          <h2>
            Organisations our Founder has <em>worked with</em>
          </h2>
          <p className="partners-sub">
            {site.founder.name} has held senior roles on programmes funded by
            these organisations, and has delivered consultancy assignments for
            the clients shown. Client logos will appear here once approved.
          </p>
        </Reveal>
        <Reveal stagger className="partner-groups">
          {GROUPS.map((g) => (
            <div className="partner-group" key={g.label}>
              <span className="partner-group-label">{g.label}</span>
              <MarqueeRow items={g.items} />
            </div>
          ))}
        </Reveal>
        {/* Room for one or two client quotes when Jackline has them. */}
      </div>
    </section>
  )
}
