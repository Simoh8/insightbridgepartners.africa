import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { site, services } from '../data/site'
import { Button } from './Reveal'

/**
 * Contact form - sends email directly via EmailJS
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    service: '',
    message: '',
  })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          reply_to: form.email,
          organisation: form.organisation,
          service: form.service,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setSent(true)
      setForm({ name: '', email: '', organisation: '', service: '', message: '' })
    } catch (error) {
      console.error('Failed to send email:', error)
      alert('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      {sent && (
        <div className="form-success" role="status">
          Message sent successfully! We'll get back to you within two working days.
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
          <select id="cf-service" value={form.service} onChange={set('service')} className="service-select">
            <option value="" disabled>Select a service…</option>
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
      <Button type="submit" variant="dark" disabled={loading}>
        {loading ? 'Sending...' : 'Send message'}
      </Button>
      <p className="form-note">
        Your message will be sent directly to {site.email}. Prefer to talk?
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
