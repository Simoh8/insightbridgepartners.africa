import { useEffect, useRef, useState } from 'react'
import Reveal, { Eyebrow } from './Reveal'
import { stats, site } from '../data/site'

const ICONS = {
  '17+': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" strokeLinecap="round" />
    </svg>
  ),
  'USD 5M+': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.5h.01M18 14.5h.01" strokeLinecap="round" />
    </svg>
  ),
  '7': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  ),
  '25+': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2.5 9.5 12 4l9.5 5.5v9L12 20l-9.5-1.5v-9z" strokeLinejoin="round" />
      <path d="M12 20V10M7 13.5l5-2.5 5 2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

function CountUp({ stat }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(stat.num)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || done.current) {
      setDisplay(stat.num)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting || done.current) return
          done.current = true
          io.disconnect()
          const start = performance.now()
          const dur = 1400
          const tick = (now) => {
            const p = Math.min((now - start) / dur, 1)
            const eased = 1 - Math.pow(1 - p, 3)
            const v = Math.round(stat.value * eased)
            setDisplay(`${stat.prefix || ''}${v}${stat.suffix || ''}`)
            if (p < 1) requestAnimationFrame(tick)
            else setDisplay(stat.num)
          }
          requestAnimationFrame(tick)
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [stat])

  return (
    <div className="num-cell" ref={ref}>
      <span className="num-ic">{ICONS[stat.num]}</span>
      <span className="num-val">{display}</span>
      <span className="num-lbl">{stat.label}</span>
    </div>
  )
}

/** Large proof numbers with icons - count up once when scrolled into view. */
export default function NumbersStrip() {
  return (
    <section className="numbers">
      <div className="wrap">
        <Reveal>
          <Eyebrow>{site.shortName} in numbers</Eyebrow>
        </Reveal>
        <Reveal stagger className="numbers-grid">
          {stats.map((s) => (
            <CountUp key={s.num} stat={s} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
