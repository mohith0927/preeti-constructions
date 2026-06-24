import { FiBox, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="container footer-grid-4">
        <div className="footer-col">
          <div className="footer-brand">
            <FiBox className="footer-logo-icon" />
            PREETI CONSTRUCTIONS
          </div>
          <h4 className="footer-tagline">"Building Dreams Into Reality"</h4>
          <p className="footer-desc">
            Premium civil construction, infrastructure development, earthwork, road development, and mechanical works delivered with quality, safety, and dependable execution.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-title">Services</h3>
          <ul className="footer-links">
            <li><Link to="/services">Civil Construction</Link></li>
            <li><Link to="/services">Infrastructure Development</Link></li>
            <li><Link to="/services">Earthwork & Excavation</Link></li>
            <li><Link to="/services">Road Development</Link></li>
            <li><Link to="/services">Mechanical Works</Link></li>
          </ul>
        </div>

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
          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href="https://wa.me/919876543210" aria-label="WhatsApp"><FaWhatsapp /></a>
            <a href="mailto:info@preeticonstructions.com" aria-label="Email"><FiMail /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container bottom-bar-inner">
          <div className="copyright">
            © 2026 PREETI CONSTRUCTIONS. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
