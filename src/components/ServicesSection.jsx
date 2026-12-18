import Reveal, { Eyebrow } from './Reveal'
import { services } from '../data/site'

/** Editorial service rows - used on the home page. */
export function ServicesList() {
  return (
    <Reveal stagger className="svc-list">
      {services.map((s) => (
        <div className="svc-row" key={s.num}>
          <div className="svc-num">{s.num}</div>
          <div className="svc-title">
            <h3>{s.title}</h3>
          </div>
          <div className="svc-desc">{s.desc}</div>
          <div className="svc-tags">{s.tags}</div>
          <div className="svc-arrow">→</div>
        </div>
      ))}
    </Reveal>
  )
}

/** Section header shared by home services block. */
export function ServicesHead() {
  return (
    <div className="services-head">
      <Reveal>
        <Eyebrow>What we do</Eyebrow>
        <h2>
          Six service areas, <em>one evidence-led partner</em>
        </h2>
      </Reveal>
      <Reveal variant="right">
        <p>
          From programme delivery and MERL to strategy, research and
          private-sector advisory - every engagement is designed around
          measurable results.
        </p>
      </Reveal>
    </div>
  )
}
