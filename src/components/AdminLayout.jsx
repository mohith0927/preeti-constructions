import { useState } from 'react'
import { FiActivity, FiFolder, FiInbox, FiLogOut, FiMenu, FiPieChart, FiUser, FiX } from 'react-icons/fi'
import { Link, useLocation } from 'react-router-dom'

export default function AdminLayout({ admin, onLogout, children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: <FiPieChart /> },
    { label: 'Projects', path: '/admin#projects', icon: <FiFolder /> },
    { label: 'Inquiries', path: '/admin/inquiries', icon: <FiInbox /> },
    { label: 'Analytics', path: '/admin#analytics', icon: <FiActivity /> },
  ]

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === '/admin' && !location.hash
    }
    if (path.includes('#')) {
      return location.pathname === '/admin' && location.hash === path.split('#')[1]
    }
    return location.pathname.startsWith(path)
  }

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="admin-layout-wrapper">
      {/* Mobile Header */}
      <div className="admin-mobile-header">
        <div className="brand">
          <div className="brand-mark">P</div>
          <div>
            <strong>PREETI</strong>
            <small>CONSTRUCTIONS</small>
          </div>
        </div>
        <button className="admin-mobile-toggle" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="brand">
            <div className="brand-mark">P</div>
            <div>
              <strong>PREETI</strong>
              <small>CONSTRUCTIONS</small>
            </div>
          </div>
        </div>
        <nav className="admin-sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className={`admin-nav-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={onLogout}>
            <FiLogOut />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-area">
        {/* Top Header */}
        <header className="admin-top-header">
          <div className="admin-header-date">
            <span>{currentDate}</span>
          </div>
          <div className="admin-header-profile">
            <div className="admin-profile-info">
              <strong>{admin?.name}</strong>
              <span>{admin?.email}</span>
            </div>
            <div className="admin-avatar">
              <FiUser />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="admin-content-scroll">
          <div className="admin-content-container">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="admin-mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}
    </div>
  )
}
