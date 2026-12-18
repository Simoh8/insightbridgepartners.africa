import Reveal, { Eyebrow } from './Reveal'
import { stats } from '../data/site'

export default function StatRail() {
  return (
    <div className="stat-rail">
      <div className="wrap" data-stagger>
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="num">
              <em>{s.num}</em>
            </div>
            <div className="lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
