import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import emailjs from '@emailjs/browser'
import { site, services } from '../data/site'
import { Button } from './Reveal'

const serviceOptions = [
  ...services.map((s) => ({ value: s.title, label: s.title })),
  { value: 'Something else', label: 'Something else' },
]

function ServiceDropdown({ id, value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [openUp, setOpenUp] = useState(false)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)

  const selectedIndex = options.findIndex((opt) => opt.value === value)
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null

  const openMenu = () => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom
      const spaceAbove = rect.top
      setOpenUp(spaceBelow < 280 && spaceAbove > spaceBelow)
    }
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0)
    setOpen(true)
  }

  const closeMenu = (restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  const selectOption = (opt) => {
    onChange(opt.value)
    closeMenu(true)
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        closeMenu(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  useEffect(() => {
    if (!open || activeIndex < 0) return
    const item = listRef.current?.children[activeIndex]
    item?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open) {
        openMenu()
      } else {
        setActiveIndex((i) => (i + 1) % options.length)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) {
        openMenu()
      } else {
        setActiveIndex((i) => (i - 1 + options.length) % options.length)
      }
    } else if (e.key === 'Home' && open) {
      e.preventDefault()
      setActiveIndex(0)
    } else if (e.key === 'End' && open) {
      e.preventDefault()
      setActiveIndex(options.length - 1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!open) {
        openMenu()
      } else if (activeIndex >= 0 && options[activeIndex]) {
        selectOption(options[activeIndex])
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      closeMenu(true)
    } else if (e.key === 'Tab' && open) {
      closeMenu(false)
    }
  }

  const listboxId = `${id}-listbox`

  return (
    <div
      ref={rootRef}
      className={`custom-select${open ? ' open' : ''}${openUp ? ' open-up' : ''}`}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`custom-select-trigger${selectedOption ? ' has-value' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open && activeIndex >= 0 ? `${id}-opt-${activeIndex}` : undefined
        }
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span className="custom-select-value">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          className="custom-select-chevron"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          className="custom-select-menu"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value
            const isActive = idx === activeIndex
            return (
              <li
                key={opt.value}
                id={`${id}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                className={`custom-select-option${isSelected ? ' selected' : ''}${isActive ? ' active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => selectOption(opt)}
              >
                <span className="custom-select-option-label">{opt.label}</span>
                {isSelected && (
                  <svg
                    className="custom-select-check"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.5 8.5l3 3 6-6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/**
 * Contact form - sends email directly via EmailJS
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    organisation: '',
    service: '',
    message: '',
    website: '', // honeypot - bots fill this, humans never see it
  })

  useEffect(() => {
    if (!showToast) return
    const timer = setTimeout(() => setShowToast(false), 5000)
    return () => clearTimeout(timer)
  }, [showToast])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setSent(false)
    setErrorMsg('')

    // Honeypot: silently accept bot submissions without sending anything.
    if (form.website) {
      setSent(true)
      setForm({ name: '', email: '', organisation: '', service: '', message: '', website: '' })
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      serviceId.startsWith('your_') ||
      templateId.startsWith('your_') ||
      publicKey.startsWith('your_')
    ) {
      setErrorMsg(
        'Email service is not configured yet. Please check your EmailJS environment variables.'
      )
      return
    }

    setLoading(true)

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          organisation: form.organisation,
          service: form.service,
          message: form.message,
        },
        { publicKey }
      )
      setSent(true)
      setShowToast(true)
      setForm({ name: '', email: '', organisation: '', service: '', message: '', website: '' })
    } catch (error) {
      console.error('Failed to send email:', error)
      const detail = error?.text || error?.message
      setErrorMsg(
        detail
          ? `Failed to send message: ${detail}`
          : 'Failed to send message. Please try again.'
      )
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
      {errorMsg && (
        <div className="form-error" role="alert">
          {errorMsg}
        </div>
      )}
      {showToast &&
        createPortal(
          <div className="toast toast-success" role="status" aria-live="polite">
            <div className="toast-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M4 9.2l3.2 3.2L14 5.6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="toast-body">
              <strong className="toast-title">Message sent</strong>
              <span className="toast-desc">
                We&apos;ll get back to you within two working days.
              </span>
            </div>
            <button
              type="button"
              className="toast-close"
              aria-label="Dismiss notification"
              onClick={() => setShowToast(false)}
            >
              ×
            </button>
            <div className="toast-progress" aria-hidden="true" />
          </div>,
          document.body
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
          <ServiceDropdown
            id="cf-service"
            value={form.service}
            onChange={(val) => setForm((f) => ({ ...f, service: val }))}
            options={serviceOptions}
            placeholder="Select a service…"
          />
        </div>
      </div>
      <div className="field hp-field" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          type="text"
          name="website"
          value={form.website}
          onChange={set('website')}
          tabIndex={-1}
          autoComplete="off"
        />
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
        Your message goes straight to our team. Prefer to talk? Call{' '}
        {site.phoneDisplay} or{' '}
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          style={{ color: 'var(--gold-deep)', fontWeight: 600 }}
        >
          message us on WhatsApp
        </a>
        .
      </p>
    </form>
  )
}
