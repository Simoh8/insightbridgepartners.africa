
import { useState } from 'react'
import Reveal, { Eyebrow } from './Reveal'
import { mapMarkers } from '../data/site'

const FLAG_EMOJIS = {
  ke: '🇰🇪',
  ug: '🇺🇬',
  tz: '🇹🇿',
  zn: '🇹🇿',
  zm: '🇿🇲',
  cd: '🇨🇩',
  rw: '🇷🇼',
  gh: '🇬🇭',
}

const connections = [
  ['gh', 'cd'],
  ['cd', 'ug'],
  ['ug', 'ke'],
  ['ke', 'rw'],
  ['ke', 'tz'],
  ['tz', 'zn'],
  ['tz', 'zm'],
]

export default function AfricaMap() {
  const [active, setActive] = useState(null)
  const [hovered, setHovered] = useState(null)

  const selected = hovered ?? active

  const getMarker = (id) => mapMarkers.find(m => m.id === id)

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
              Our Founder has worked on programmes in Kenya,
              Uganda, Tanzania (including Zanzibar), Zambia,
              DRC, Rwanda and Ghana. Select a marker to
              explore our work across Africa.
            </p>
          </Reveal>
        </div>

        <Reveal className="africa-map-wrap">

          <div className="africa-map-stage">

            <div className="map-grid" />

            <img
              src="/africa-map.svg"
              alt="Map of Africa"
              className="africa-map"
            />

            {/* Animated connections */}
            <svg
              className="map-connections"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {connections.map(([from, to], i) => {
                const a = getMarker(from)
                const b = getMarker(to)

                if (!a || !b) return null

                return (
                  <line
                    key={`${from}-${to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className="map-connection"
                    style={{ '--line-delay': `${1.2 + i * 0.2}s` }}
                  />
                )
              })}
            </svg>

            {/* Location markers */}
            {mapMarkers.map((m, i) => (
              <button
                key={m.id}
                type="button"
                className={`map-pin ${
                  selected === m.id ? 'active' : ''
                }`}
                style={{
                  left: `${m.x}%`,
                  top: `${m.y}%`,
                  '--pin-delay': `${0.8 + i * 0.16}s`,
                }}
                onMouseEnter={() => setHovered(m.id)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(m.id)}
                onBlur={() => setHovered(null)}
                onClick={() =>
                  setActive(active === m.id ? null : m.id)
                }
                aria-label={`${m.name}: ${m.projects.join(', ')}`}
                aria-expanded={selected === m.id}
              >
                <span className="pin-pulse" />
                <span className="pin-flag">{FLAG_EMOJIS[m.id]}</span>

                <span className="pin-label">
                  {m.name}
                </span>

                <span className="pin-tip" role="tooltip">
                  <span className="tip-eyebrow">
                    INSIGHT BRIDGE PARTNERS
                  </span>

                  <strong>{m.name}</strong>

                  <span className="tip-count">
                    {m.projects.length} PROJECT
                    {m.projects.length !== 1 ? 'S' : ''}
                  </span>

                  <ul>
                    {m.projects.map((project) => (
                      <li key={project}>{project}</li>
                    ))}
                  </ul>

                  <span className="tip-footer">
                    Our work across Africa
                  </span>
                </span>
              </button>
            ))}

            <div className="map-caption">
              <span className="caption-dot" />
              REGIONAL EXPERIENCE · AFRICA
            </div>

            <div className="map-coordinates">
              07 COUNTRIES / 08 LOCATIONS
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  )
}
