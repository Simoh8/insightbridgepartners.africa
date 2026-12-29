import { useState } from 'react'
import Reveal, { Eyebrow } from './Reveal'
import { mapMarkers } from '../data/site'

/**
 * Stylised Africa map (navy) with gold markers for the countries where
 * the Founder has worked. Hover or tap a marker to see the projects there.
 */
export default function AfricaMap() {
  const [active, setActive] = useState(null)

  return (
    <section className="africa">
      <div className="wrap">
        <div className="africa-head">
          <Reveal>
            <Eyebrow>Where we have worked</Eyebrow>
            <h2>
              Seven countries, <em>one bridge</em>
            </h2>
          </Reveal>
          <Reveal variant="right">
            <p>
              Our Founder has worked on programmes in Kenya, Uganda,
              Tanzania (including Zanzibar), Zambia, DRC, Rwanda and Ghana.
              Select a marker to see the work there.
            </p>
          </Reveal>
        </div>
        <Reveal className="africa-map-wrap">
          <img
            src="/africa-map.svg"
            alt="Map of Africa showing countries where Insight Bridge Partners has worked"
            className="africa-map"
          />
          {mapMarkers.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`map-pin${active === m.id ? ' active' : ''}`}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              onMouseEnter={() => setActive(m.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(m.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(active === m.id ? null : m.id)}
              aria-label={`${m.name}: ${m.projects.join(', ')}`}
            >
              <span className="pin-dot" />
              <span className="pin-tip" role="tooltip">
                <strong>{m.name}</strong>
                <ul>
                  {m.projects.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </span>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
