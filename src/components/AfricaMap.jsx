import { useState } from 'react'
import Reveal, { Eyebrow } from './Reveal'
import OrthographicGlobe, { MARKER_COORDS } from './OrthographicGlobe'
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
  const [active, setActive] = useState('ke')
  const [hovered, setHovered] = useState(null)

  const selectedId = hovered ?? active
  const getMarker = (id) => mapMarkers.find((m) => m.id === id)
  const selectedMarker = getMarker(selectedId) || mapMarkers[0]
  const selectedCoord = MARKER_COORDS[selectedMarker.id]

  return (
    <section className="africa" id="footprint">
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
              Our Founder has worked on programmes in Kenya, Uganda, Tanzania
              (including Zanzibar), Zambia, DRC, Rwanda and Ghana. Hover or tap
              any marker to explore our work across Africa.
            </p>
          </Reveal>
        </div>

        <Reveal className="africa-showcase">
          {/* Left column: 3D Globe + Country Pills + Docked Project Card */}
          <div className="africa-sidebar">
            <OrthographicGlobe
              markers={mapMarkers}
              selectedId={selectedId}
              onSelect={(id) => setActive(id)}
            />

            <div className="africa-pills" role="tablist" aria-label="Countries and locations">
              {mapMarkers.map((m) => {
                const isSelected = selectedId === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`africa-pill ${isSelected ? 'active' : ''}`}
                    onMouseEnter={() => setHovered(m.id)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => setActive(m.id)}
                  >
                    <span className="pill-flag" aria-hidden="true">
                      {FLAG_EMOJIS[m.id]}
                    </span>
                    <span>{m.id === 'zn' ? 'Zanzibar' : m.name}</span>
                  </button>
                )
              })}
            </div>

            <div className="africa-inspector" aria-live="polite">
              <div className="inspector-top">
                <span className="inspector-eyebrow">ACTIVE FOOTPRINT</span>
                {selectedCoord && (
                  <span className="inspector-coord">{selectedCoord.label}</span>
                )}
              </div>

              <div className="inspector-title-row">
                <span className="inspector-flag" aria-hidden="true">
                  {FLAG_EMOJIS[selectedMarker.id]}
                </span>
                <div>
                  <h3>{selectedMarker.name}</h3>
                  <span className="inspector-count">
                    {selectedMarker.projects.length} PROGRAMME
                    {selectedMarker.projects.length !== 1 ? 'S' : ''}
                  </span>
                </div>
              </div>

              <ul className="inspector-list">
                {selectedMarker.projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: Elevated Ivory Plate with Navy Africa Map & Gold Markers */}
          <div className="africa-plate">
            <div className="africa-map-stage">
              <div className="map-grid" />

              <img
                src="/africa-map.svg"
                alt="Map of Africa highlighting Kenya, Uganda, Tanzania, Zanzibar, Zambia, DRC, Rwanda and Ghana"
                className="africa-map"
              />

              {/* Animated gold connections */}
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
                  const isHighlighted = selectedId === from || selectedId === to
                  return (
                    <line
                      key={`${from}-${to}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={`map-connection ${isHighlighted ? 'highlighted' : ''}`}
                      style={{ '--line-delay': `${0.8 + i * 0.16}s` }}
                    />
                  )
                })}
              </svg>

              {/* Location markers */}
              {mapMarkers.map((m, i) => {
                const isSelected = selectedId === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`map-pin ${isSelected ? 'active' : ''}`}
                    style={{
                      left: `${m.x}%`,
                      top: `${m.y}%`,
                      '--pin-delay': `${0.4 + i * 0.12}s`,
                    }}
                    onMouseEnter={() => setHovered(m.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(m.id)}
                    onBlur={() => setHovered(null)}
                    onClick={() => setActive(m.id)}
                    aria-label={`${m.name}: ${m.projects.join(', ')}`}
                    aria-pressed={isSelected}
                  >
                    <span className="pin-pulse" />
                    <span className="pin-flag">{FLAG_EMOJIS[m.id]}</span>

                    <span className="pin-label">
                      {m.id === 'zn' ? 'Zanzibar' : m.name}
                    </span>

                    <span className="pin-tip" role="tooltip">
                      <span className="tip-eyebrow">INSIGHT BRIDGE PARTNERS</span>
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
                    </span>
                  </button>
                )
              })}

              <div className="map-caption">
                <span className="caption-dot" />
                REGIONAL EXPERIENCE · AFRICA
              </div>

              <div className="map-coordinates">07 COUNTRIES · 08 LOCATIONS</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
