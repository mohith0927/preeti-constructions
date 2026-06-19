import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { NavLink, Link } from 'react-router-dom'
import { company } from '../data/siteData'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">PC</span>
        <span>
          <strong>{company.name}</strong>
          <small>Engineering & Infrastructure</small>
        </span>
      </Link>

      <button className="nav-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation">
        {open ? <FiX /> : <FiMenu />}
      </button>

      <nav className={open ? 'nav-links is-open' : 'nav-links'}>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} onClick={() => setOpen(false)}>
            {item.label}
          </NavLink>
        ))}
        <Link to="/request-quote" className="btn btn-gold nav-cta" onClick={() => setOpen(false)}>
          Request Quote
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
