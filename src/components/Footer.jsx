import { FiBox, FiClock, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="container footer-grid-4">
        {/* COLUMN 1: Company Information */}
        <div className="footer-col">
          <div className="footer-brand">
            <FiBox className="footer-logo-icon" />
            PREETI CONSTRUCTIONS
          </div>
          <div className="footer-sub-brand">Engineering & Infrastructure</div>
          <h4 className="footer-tagline">"Building Dreams Into Reality"</h4>
          <p className="footer-desc">
            PREETI CONSTRUCTIONS specializes in civil construction, infrastructure development, earthwork, and mechanical works across Telangana.
          </p>
        </div>

        {/* COLUMN 2: Quick Links */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/request-quote">Request Quote</Link></li>
          </ul>
        </div>

        {/* COLUMN 3: Services */}
        <div className="footer-col">
          <h3 className="footer-title">Services</h3>
          <ul className="footer-links">
            <li><Link to="/services">Civil Construction</Link></li>
            <li><Link to="/services">Infrastructure Development</Link></li>
            <li><Link to="/services">Earthwork & Excavation</Link></li>
            <li><Link to="/services">Road & Highway Development</Link></li>
            <li><Link to="/services">Mechanical Works</Link></li>
            <li><Link to="/services">Commercial Buildings</Link></li>
          </ul>
        </div>

        {/* COLUMN 4: Contact Information */}
        <div className="footer-col contact-col">
          <h3 className="footer-title">Contact Information</h3>
          <div className="contact-item">
            <FiMapPin className="contact-icon" />
            <span>Hyderabad, Telangana</span>
          </div>
          <div className="contact-item">
            <FiPhone className="contact-icon" />
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>
          <div className="contact-item">
            <FiMail className="contact-icon" />
            <a href="mailto:info@preeticonstructions.com">info@preeticonstructions.com</a>
          </div>
          <div className="contact-item">
            <FiClock className="contact-icon" />
            <span>Mon - Sat : 9:00 AM - 6:00 PM</span>
          </div>
          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="#" aria-label="WhatsApp">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.2c-32.6 0-64.4-8.8-92.4-25.3l-6.6-3.9-68.6 18 18.3-66.9-4.3-6.8c-18.1-28.8-27.6-62.1-27.6-96.1 0-103.5 84.3-187.8 187.9-187.8 50.2 0 97.4 19.6 132.8 55.1 35.5 35.5 55 82.6 55 132.8-.1 103.4-84.4 187.9-187.9 187.9zm102.8-140.7c-5.6-2.8-33.3-16.5-38.5-18.4-5.2-1.9-9-2.8-12.8 2.8-3.8 5.6-14.7 18.4-18 22.2-3.3 3.8-6.6 4.2-12.2 1.4-5.6-2.8-23.7-8.8-45.2-28.1-16.7-15-28-33.6-31.3-39.2-3.3-5.6-.4-8.6 2.4-11.4 2.5-2.5 5.6-6.6 8.4-9.9 2.8-3.3 3.8-5.6 5.6-9.4 1.9-3.8.9-7.1-.5-9.9-1.4-2.8-12.8-30.9-17.5-42.3-4.6-11.1-9.3-9.6-12.8-9.8-3.3-.2-7.1-.2-10.9-.2-3.8 0-9.9 1.4-15.1 7.1-5.2 5.6-19.9 19.4-19.9 47.4 0 28 20.4 55.1 23.2 58.8 2.8 3.8 40.1 61.2 97.1 84.8 13.6 5.6 24.2 8.9 32.5 11.4 13.6 4.3 26 3.7 35.8 2.2 11-1.7 33.3-13.6 38-26.7 4.7-13.1 4.7-24.2 3.3-26.7-1.4-2.5-5.2-3.9-10.8-6.7z"></path></svg>
            </a>
            <a href="mailto:info@preeticonstructions.com" aria-label="Email"><FiMail /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container bottom-bar-inner">
          <div className="copyright">
            © 2026 PREETI CONSTRUCTIONS.<br className="mobile-br" /> All Rights Reserved.
          </div>
          <div className="credits-section">
            <div className="designed-by">
              Designed & Developed by <span>NEXVORA SOLUTIONS</span>
            </div>
            <div className="team-members">
              <strong>Team Members:</strong> K. Mohith • K. Sameera • K. Spandana
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
