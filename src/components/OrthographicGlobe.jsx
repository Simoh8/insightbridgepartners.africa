import { useEffect, useMemo, useRef, useState } from 'react'
import { feature } from 'topojson-client'
import worldAtlas from 'world-atlas/countries-110m.json'

const ACTIVE_COUNTRY_IDS = new Set([
  '404', // Kenya
  '800', // Uganda
  '834', // Tanzania
  '894', // Zambia
  '180', // DRC
  '646', // Rwanda
  '288', // Ghana
])

export const MARKER_COORDS = {
  ke: { lat: -1.29, lon: 36.82, label: '1.29°S, 36.82°E' },
  ug: { lat: 0.35, lon: 32.58, label: '0.35°N, 32.58°E' },
  tz: { lat: -6.37, lon: 34.89, label: '6.37°S, 34.89°E' },
  zn: { lat: -6.16, lon: 39.2, label: '6.16°S, 39.20°E' },
  zm: { lat: -13.13, lon: 27.85, label: '13.13°S, 27.85°E' },
  cd: { lat: -4.04, lon: 21.76, label: '4.04°S, 21.76°E' },
  rw: { lat: -1.94, lon: 29.87, label: '1.94°S, 29.87°E' },
  gh: { lat: 7.95, lon: -1.02, label: '7.95°N, 1.02°W' },
}

const DEG = Math.PI / 180
const SIZE = 260
const CX = SIZE / 2
const CY = SIZE / 2
const R = 108

function projectPoint(lon, lat, centerLon, centerLat) {
  const lambda = lon * DEG
  const phi = lat * DEG
  const lambda0 = centerLon * DEG
  const phi0 = centerLat * DEG

  const cosPhi = Math.cos(phi)
  const sinPhi = Math.sin(phi)
  const cosPhi0 = Math.cos(phi0)
  const sinPhi0 = Math.sin(phi0)
  const dLambda = lambda - lambda0
  const cosDLambda = Math.cos(dLambda)

  const cosC = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosDLambda
  const x = CX + R * cosPhi * Math.sin(dLambda)
  const y = CY - R * (cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosDLambda)

  return { x, y, visible: cosC >= 0, cosC }
}

function ringToPath(ring, centerLon, centerLat) {
  if (!ring || ring.length < 3) return ''
  let d = ''
  let anyVisible = false
  let prevVisible = false

  for (let i = 0; i < ring.length; i++) {
    const [lon, lat] = ring[i]
    const pt = projectPoint(lon, lat, centerLon, centerLat)
    if (pt.visible) {
      anyVisible = true
      d += `${prevVisible ? 'L' : 'M'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
      prevVisible = true
    } else {
      // Clamp horizon edge point so front-facing coast doesn't break abruptly
      const dx = pt.x - CX
      const dy = pt.y - CY
      const len = Math.hypot(dx, dy) || 1
      const hx = CX + (dx / len) * R
      const hy = CY + (dy / len) * R
      if (prevVisible) {
        d += `L${hx.toFixed(1)},${hy.toFixed(1)}`
      }
      prevVisible = false
    }
  }

  return anyVisible ? `${d}Z` : ''
}

function geometryToPath(geometry, centerLon, centerLat) {
  if (!geometry) return ''
  if (geometry.type === 'Polygon') {
    return geometry.coordinates.map((r) => ringToPath(r, centerLon, centerLat)).join('')
  }
  if (geometry.type === 'MultiPolygon') {
    return geometry.coordinates
      .map((poly) => poly.map((r) => ringToPath(r, centerLon, centerLat)).join(''))
      .join('')
  }
  return ''
}

function buildGraticule(centerLon, centerLat) {
  const paths = []
  for (let lat = -60; lat <= 60; lat += 30) {
    let seg = ''
    let drawing = false
    for (let lon = -180; lon <= 180; lon += 6) {
      const pt = projectPoint(lon, lat, centerLon, centerLat)
      if (pt.visible) {
        seg += `${drawing ? 'L' : 'M'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
        drawing = true
      } else {
        drawing = false
      }
    }
    if (seg) paths.push(seg)
  }
  for (let lon = -150; lon <= 180; lon += 30) {
    let seg = ''
    let drawing = false
    for (let lat = -84; lat <= 84; lat += 6) {
      const pt = projectPoint(lon, lat, centerLon, centerLat)
      if (pt.visible) {
        seg += `${drawing ? 'L' : 'M'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`
        drawing = true
      } else {
        drawing = false
      }
    }
    if (seg) paths.push(seg)
  }
  return paths
}

/**
 * Interactive 3D orthographic globe powered by world-atlas + topojson-client.
 * Smoothly rotates to the active marker and supports pointer drag-to-spin.
 */
export default function OrthographicGlobe({ markers, selectedId, onSelect }) {
  const countries = useMemo(() => {
    const geo = feature(worldAtlas, worldAtlas.objects.countries)
    return geo.features
  }, [])

  const target = MARKER_COORDS[selectedId] || { lon: 25, lat: -2 }
  const [rotation, setRotation] = useState({ lon: target.lon, lat: target.lat })
  const dragRef = useRef(null)
  const animRef = useRef(null)
  const isDraggingRef = useRef(false)

  // Smoothly ease toward the selected country when not dragging
  useEffect(() => {
    let cancelled = false
    const step = () => {
      if (cancelled) return
      if (!isDraggingRef.current) {
        setRotation((prev) => {
          const dLon = target.lon - prev.lon
          const dLat = target.lat - prev.lat
          if (Math.abs(dLon) < 0.08 && Math.abs(dLat) < 0.08) {
            return prev
          }
          return {
            lon: prev.lon + dLon * 0.09,
            lat: prev.lat + dLat * 0.09,
          }
        })
      }
      animRef.current = requestAnimationFrame(step)
    }
    animRef.current = requestAnimationFrame(step)
    return () => {
      cancelled = true
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [target.lon, target.lat])

  const handlePointerDown = (e) => {
    isDraggingRef.current = true
    dragRef.current = { x: e.clientX, y: e.clientY, lon: rotation.lon, lat: rotation.lat }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !dragRef.current) return
    const dx = e.clientX - dragRef.current.x
    const dy = e.clientY - dragRef.current.y
    setRotation({
      lon: dragRef.current.lon - dx * 0.45,
      lat: Math.max(-55, Math.min(55, dragRef.current.lat + dy * 0.35)),
    })
  }

  const handlePointerUp = (e) => {
    isDraggingRef.current = false
    dragRef.current = null
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const graticule = useMemo(
    () => buildGraticule(rotation.lon, rotation.lat),
    [rotation.lon, rotation.lat]
  )

  return (
    <div className="globe-widget">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="globe-svg"
        role="img"
        aria-label="Interactive globe highlighting Insight Bridge Partners countries in Africa"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <defs>
          <radialGradient id="globe-ocean" cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#26457a" />
            <stop offset="65%" stopColor="#132544" />
            <stop offset="100%" stopColor="#0a162b" />
          </radialGradient>
          <radialGradient id="globe-halo" cx="50%" cy="50%" r="50%">
            <stop offset="78%" stopColor="rgba(201,164,94,0)" />
            <stop offset="96%" stopColor="rgba(201,164,94,0.18)" />
            <stop offset="100%" stopColor="rgba(201,164,94,0)" />
          </radialGradient>
        </defs>

        <circle cx={CX} cy={CY} r={R + 12} fill="url(#globe-halo)" />
        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="url(#globe-ocean)"
          stroke="rgba(220,192,132,0.35)"
          strokeWidth="1"
        />

        <g className="globe-graticule">
          {graticule.map((d, idx) => (
            <path key={idx} d={d} fill="none" stroke="rgba(220,192,132,0.11)" strokeWidth="0.6" />
          ))}
        </g>

        <g>
          {countries.map((c) => {
            const d = geometryToPath(c.geometry, rotation.lon, rotation.lat)
            if (!d) return null
            const isActive = ACTIVE_COUNTRY_IDS.has(String(c.id))
            return (
              <path
                key={c.id}
                d={d}
                className={isActive ? 'globe-land active' : 'globe-land'}
              />
            )
          })}
        </g>

        <g>
          {markers.map((m) => {
            const coord = MARKER_COORDS[m.id]
            if (!coord) return null
            const pt = projectPoint(coord.lon, coord.lat, rotation.lon, rotation.lat)
            if (!pt.visible) return null
            const isSelected = m.id === selectedId
            return (
              <g
                key={m.id}
                className={`globe-dot-group ${isSelected ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onSelect(m.id)
                }}
              >
                {isSelected && (
                  <circle cx={pt.x} cy={pt.y} r="9" className="globe-dot-ring" />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 4.2 : 2.8}
                  className="globe-dot"
                />
              </g>
            )
          })}
        </g>
      </svg>

      <div className="globe-meta">
        <span className="globe-meta-tag">GLOBAL CONTEXT · DRAG TO SPIN</span>
        <span className="globe-meta-coords">{target.label}</span>
      </div>
    </div>
  )
}
