import { Link } from 'react-router-dom'
import Reveal, { Eyebrow } from './Reveal'
import { services, site } from '../data/site'

const ICONS = [
  // programme management - clipboard/checklist
  <svg key="pm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M9 11l2 2 4-4.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  // MERL - bar chart
  <svg key="merl" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" /></svg>,
  // strategy - compass
  <svg key="strat" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2z" strokeLinejoin="round" /></svg>,
  // research - magnifier
  <svg key="res" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" strokeLinecap="round" /></svg>,
  // capacity - people
  <svg key="cap" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5M16 5.2a3.2 3.2 0 0 1 0 5.9M17.5 15.4c2 .7 3.4 2.2 3.9 4.6" strokeLinecap="round" /></svg>,
  // private sector - briefcase
  <svg key="biz" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12" rx="2" /><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18" /></svg>,
]

/** Six compact service cards for the landing page - full detail lives on /services. */
export default function ServiceCards() {
  return (
    <section className="services-cards">
      <div className="wrap">
        <div className="svc-cards-head">
          <Reveal>
            <Eyebrow>What we do</Eyebrow>
            <h2>
              Six service areas, <em>one evidence-led partner</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <p>
              {site.mandate}
            </p>
          </Reveal>
        </div>
        <Reveal stagger className="svc-cards-grid">
          {services.map((s, i) => (
            <Link
              key={s.num}
              to={`/services#service-${s.num}`}
              className="svc-card"
            >
              <span className="svc-card-ic">{ICONS[i]}</span>
              <span className="svc-card-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.card}</p>
              <span className="svc-card-more">Learn more →</span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
