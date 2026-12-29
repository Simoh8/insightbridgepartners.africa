import { Link } from 'react-router-dom'
import { navLinks, site } from '../data/site'
import { LogoMark } from './Logo'

function SocialIcon({ d, label }) {
  return (
    <span className="social-icon is-placeholder" title={`${label} - coming soon`} aria-label={`${label} (coming soon)`}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  )
}

const SOCIAL_ICONS = {
  linkedin:
    'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z',
  facebook:
    'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07z',
  instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.07-.22 1.65-.37 2.04a3.4 3.4 0 0 0-.82-1.27 3.4 3.4 0 0 0-1.27-.82c-.39-.15-.97-.32-2.04-.37-1.24-.06-1.61-.07-4.76-.07s-3.52.01-4.76.07c-1.07.05-1.65.22-2.04.37-.51.2-.88.44-1.27.82-.38.39-.62.76-.82 1.27-.15.39-.32.97-.37 2.04-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.07.22 1.65.37 2.04.2.51.44.88.82 1.27.39.38.76.62 1.27.82.39.15.97.32 2.04.37 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.07-.05 1.65-.22 2.04-.37.51-.2.88-.44 1.27-.82.38-.39.62-.76.82-1.27.15-.39.32-.97.37-2.04.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.07-.22-1.65-.37-2.04a3.4 3.4 0 0 0-.82-1.27 3.4 3.4 0 0 0-1.27-.82c-.39-.15-.97-.32-2.04-.37-1.24-.06-1.61-.07-4.76-.07zm0 2.77a5.45 5.45 0 1 1 0 10.9 5.45 5.45 0 0 1 0-10.9zm0 8.99a3.54 3.54 0 1 0 0-7.08 3.54 3.54 0 0 0 0 7.08zm6.94-10.4a1.27 1.27 0 1 1-2.55 0 1.27 1.27 0 0 1 2.55 0z',
}

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link to="/" className="brand">
              <LogoMark height={34} />
            </Link>
            <p>
              {site.legalName} is a strategy, monitoring and evaluation
              consultancy founded on 17+ years of specialist experience,
              helping governments, funders and businesses across Africa turn
              evidence into strategy, and strategy into measurable results.
            </p>
            <div className="foot-social">
              <a
                href={`tel:${site.phoneTel}`}
                className="social-icon"
                aria-label={`Call ${site.phoneDisplay}`}
                title={site.phoneDisplay}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.05 15.05 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M16 .8C7.5.8.8 7.5.8 16c0 2.7.7 5.3 2 7.6L.8 31.2l7.8-2c2.2 1.2 4.7 1.9 7.4 1.9 8.5 0 15.2-6.7 15.2-15.2S24.5.8 16 .8zm0 27.6c-2.3 0-4.5-.6-6.4-1.8l-.5-.3-4.6 1.2 1.2-4.5-.3-.5c-1.3-2-2-4.3-2-6.7C3.4 9 9 3.4 16 3.4S28.6 9 28.6 16 23 28.4 16 28.4zm7-9.5c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.8-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.4.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.8-2-1.2-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.2s1.4 3.7 1.5 4c.2.2 2.7 4.1 6.5 5.7.9.4 1.6.6 2.2.8.9.3 1.7.2 2.4.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5z" />
                </svg>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="social-icon"
                aria-label={`Email ${site.email}`}
                title={site.email}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </a>
              <SocialIcon d={SOCIAL_ICONS.linkedin} label="LinkedIn" />
              <SocialIcon d={SOCIAL_ICONS.facebook} label="Facebook" />
              <SocialIcon d={SOCIAL_ICONS.instagram} label="Instagram" />
            </div>
          </div>
          <div className="foot-col">
            <h5>Explore</h5>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="foot-col">
            <h5>Practice</h5>
            <ul>
              <li>
                <Link to="/services">Programme Management</Link>
              </li>
              <li>
                <Link to="/services">MERL</Link>
              </li>
              <li>
                <Link to="/services">Strategy &amp; Organisational Development</Link>
              </li>
              <li>
                <Link to="/services">Private-Sector Advisory</Link>
              </li>
            </ul>
          </div>
          <div className="foot-col foot-contact">
            <h5>Contact</h5>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              <br />
              {site.address}
            </p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            © {year} {site.legalName}. All rights reserved.
          </span>
          <span>{site.slogan}</span>
        </div>
      </div>
    </footer>
  )
}
