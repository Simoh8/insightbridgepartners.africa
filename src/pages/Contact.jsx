import Reveal, { Eyebrow, PageHero } from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { images, site } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'

function ContactInfo() {
  return (
    <Reveal>
      <div className="contact-info">
        <Eyebrow>Get in touch</Eyebrow>
        <h2>
          Tell us what you want to <em>understand</em>
        </h2>
        <p>
          Contact us to discuss your consultancy needs, upcoming projects or
          strategic priorities. Whether you are a government ministry, an
          international agency, an NGO, a financial institution or a
          private-sector enterprise, {site.name} brings 17+ years of specialist
          expertise and is ready to partner with you.
        </p>
        <div className="contact-channel">
          <div className="ci">✉</div>
          <div>
            <div className="ck">Email</div>
            <a className="cv" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
        <div className="contact-channel">
          <div className="ci">☎</div>
          <div>
            <div className="ck">Phone</div>
            <a className="cv" href={`tel:${site.phoneTel}`}>
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="contact-channel">
          <div className="ci">◈</div>
          <div>
            <div className="ck">Office</div>
            <div className="cv">{site.address}</div>
          </div>
        </div>
        <div className="contact-channel">
          <div className="ci">
            <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M16 .8C7.5.8.8 7.5.8 16c0 2.7.7 5.3 2 7.6L.8 31.2l7.8-2c2.2 1.2 4.7 1.9 7.4 1.9 8.5 0 15.2-6.7 15.2-15.2S24.5.8 16 .8zm0 27.6c-2.3 0-4.5-.6-6.4-1.8l-.5-.3-4.6 1.2 1.2-4.5-.3-.5c-1.3-2-2-4.3-2-6.7C3.4 9 9 3.4 16 3.4S28.6 9 28.6 16 23 28.4 16 28.4zm7-9.5c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.8-2-1.2-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.2s1.4 3.7 1.5 4c.2.2 2.7 4.1 6.5 5.7.9.4 1.6.6 2.2.8.9.3 1.7.2 2.4.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z" />
            </svg>
          </div>
          <div>
            <div className="ck">WhatsApp</div>
            <a
              className="cv"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              Chat with our team
            </a>
          </div>
        </div>
        <div className="contact-map">
          <iframe
            title="Insight Bridge Partners office location - Nairobi, Kenya"
            src="https://www.google.com/maps?q=Nairobi,+Kenya&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </Reveal>
  )
}

export default function Contact() {
  usePageTitle('Contact — Insight Bridge Partners')
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Turn Your Ideas into <em>Measurable Results</em>"
        subtitle="Contact us to discuss your consultancy needs, upcoming projects or strategic priorities. With 17+ years of specialist experience, we will come back to you within two working days."
        image={images.contact.src}
      />
      <section style={{ paddingTop: 110, paddingBottom: 130 }}>
        <div className="wrap">
          <div className="contact-grid">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
