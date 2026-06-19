import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { company } from '../data/siteData'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">{company.name}</div>
          <p>{company.tagline}</p>
          <p className="footer-note">Civil, infrastructure, and mechanical execution shaped by quality control, site safety, and reliable delivery.</p>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/projects">Project Gallery</Link>
          <Link to="/services">Services</Link>
          <Link to="/request-quote">Request Quote</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${company.phone}`}><FiPhone /> {company.phone}</a>
          <a href={`mailto:${company.email}`}><FiMail /> {company.email}</a>
          <span><FiMapPin /> Gajwel, Telangana</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PREETI CONSTRUCTIONS. All rights reserved.</span>
        <span>Built around dependable engineering delivery.</span>
      </div>
    </footer>
  )
}

export default Footer
