import Reveal, { Eyebrow } from './Reveal'
import { approach } from '../data/site'

export default function ApproachSteps({ id = 'approach', compact = false }) {
  return (
    <section className={`approach${compact ? ' compact' : ''}`} id={id}>
      <div className="approach-bg" />
      <div className="wrap">
        <div className="ap-head">
          <Reveal>
            <Eyebrow dark>Our approach</Eyebrow>
            <h2>
              {compact ? (
                <>
                  How we <em>work</em>
                </>
              ) : (
                <>
                  Five principles, <em>every engagement</em>
                </>
              )}
            </h2>
          </Reveal>
          {!compact && (
            <Reveal variant="right">
              <p>
                IBP applies an integrated, evidence-driven and results-oriented
                approach to consultancy delivery.
              </p>
            </Reveal>
          )}
        </div>
        <Reveal className="ap-track">
          <div className="fill" />
          <div className="ap-grid" data-stagger>
            {approach.map((a) => (
              <div className="ap-step" key={a.num}>
                <div className="ap-node">{a.num}</div>
                <h4>{a.title}</h4>
                {compact ? (
                  <p className="ap-short">{a.short}</p>
                ) : (
                  <p>{a.desc}</p>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
