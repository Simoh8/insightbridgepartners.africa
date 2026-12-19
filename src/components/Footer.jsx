import { Link } from 'react-router-dom'
import { navLinks, site } from '../data/site'
import { LogoMark } from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link to="/" className="brand">
              <span className="mark">
                <LogoMark />
              </span>
              <span>{site.name}</span>
            </Link>
            <p>
              {site.legalName} is a multisectoral management and development
              consultancy with 17+ years of specialist experience providing strategic
              advisory, programme management, research, MERL, organisational
              development and business advisory services.
            </p>
            <div className="tag">{site.tagline}</div>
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
              {site.location}
              <br />
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp us
              </a>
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
