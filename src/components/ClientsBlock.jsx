import Reveal, { Eyebrow } from './Reveal'
import { clients } from '../data/site'

/** "Why InsightBridge" + client list - used on home and about. */
export default function ClientsBlock() {
  return (
    <section className="why" id="why">
      <div className="wrap">
        <div className="why-grid">
          <Reveal>
            <Eyebrow>Who we work with</Eyebrow>
            <h2>
              Partners across <em>every sector</em>
            </h2>
            <p>
              We partner with governments, development organisations,
              international agencies, NGOs, foundations, financial institutions
              and private-sector enterprises.
            </p>
            <div className="pull">
              We strengthen institutional performance, improve programme
              delivery, inform decision-making and drive sustainable results.
            </div>
            <p>
              From TDB Group and Mastercard Foundation to county governments and
              SACCOs, our clients share one thing: they need 17+ years of
              specialist expertise that delivers measurable results.
            </p>
          </Reveal>
          <Reveal variant="right">
            <span className="client-head">Who we work with</span>
            <div className="clients">
              {clients.map((c) => (
                <div className="client" key={c}>
                  <span className="name">{c}</span>
                  <span className="ic">→</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
