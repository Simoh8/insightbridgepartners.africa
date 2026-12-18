import Reveal from './Reveal'
import { impactCells } from '../data/site'

export default function ImpactStrip() {
  return (
    <section className="impact">
      <div className="wrap">
        <Reveal stagger className="impact-grid">
          {impactCells.map((c) => (
            <div className="impact-cell" key={c.title}>
              <div className="ic">{c.ic}</div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
