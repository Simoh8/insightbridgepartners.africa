import { useState } from 'react'
import { site, services } from '../data/site'
import { Button } from './Reveal'

/**
 * Contact form - composes a pre-filled email and opens the visitor's mail
 * client via mailto:. Also offers a direct email fallback.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    service: '',
    message: '',
  })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const buildMailto = () => {
    const subject = encodeURIComponent(
      `Enquiry - ${form.service || 'General'} - ${form.name || 'Website visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Email: ${form.email}\n` +
        `Organisation: ${form.organisation || '-'}\n` +
        `Area of interest: ${form.service || '-'}\n\n` +
        `Message:\n${form.message}\n`
    )
    return `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const onSubmit = (e) => {
    e.preventDefault()
    window.location.href = buildMailto()
    setSent(true)
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      {sent && (
        <div className="form-success" role="status">
          Your email client should now be open with the message composed. If
          nothing happened, email us directly at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a> or message us on
          WhatsApp.
        </div>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Full name *</label>
          <input
            id="cf-name"
            type="text"
            required
            value={form.name}
            onChange={set('name')}
            placeholder="Jane Doe"
          />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email *</label>
          <input
            id="cf-email"
            type="email"
            required
            value={form.email}
            onChange={set('email')}
            placeholder="jane@organisation.org"
          />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-org">Organisation</label>
          <input
            id="cf-org"
            type="text"
            value={form.organisation}
            onChange={set('organisation')}
            placeholder="Organisation / company"
          />
        </div>
        <div className="field">
          <label htmlFor="cf-service">Area of interest</label>
          <select id="cf-service" value={form.service} onChange={set('service')}>
            <option value="">Select a service…</option>
            {services.map((s) => (
              <option key={s.num} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-msg">How can we help? *</label>
        <textarea
          id="cf-msg"
          required
          value={form.message}
          onChange={set('message')}
          placeholder="Tell us about your programme, the decision you need to make, and the evidence you are looking for…"
        />
      </div>
      <Button type="submit" variant="dark">
        Send message
      </Button>
      <p className="form-note">
        This opens your email client addressed to {site.email}. Prefer to talk?
        Call {site.phoneDisplay} or{' '}
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--gold)', fontWeight: 600 }}
        >
          message us on WhatsApp
        </a>
        .
      </p>
    </form>
  )
}
