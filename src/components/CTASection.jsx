import Reveal, { Eyebrow, Button } from './Reveal'
import { images, site } from '../data/site'

export default function CTASection() {
  return (
    <section className="cta" id="contact">
      <div className="bg" style={{ backgroundImage: `url(${images.cta.src})` }} />
      <div className="wrap">
        <Reveal className="cta-inner">
          <Eyebrow dark>Let's talk</Eyebrow>
          <h2>
            Let&apos;s Turn Your Ideas into <em>Measurable Results</em>
          </h2>
          <p>
            Whether you are seeking strategic advisory, programme management,
            research, organisational strengthening or business transformation,
            {site.name} brings 17+ years of specialist expertise and is ready to
            partner with you.
          </p>
          <Button to="/contact">Contact us today</Button>
        </Reveal>
      </div>
    </section>
  )
}
