import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './pages/About'
import Admin from './pages/Admin'
import AdminInquiries from './pages/AdminInquiries'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Projects from './pages/Projects'
import RequestQuote from './pages/RequestQuote'
import Services from './pages/Services'

const pageMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.32, ease: 'easeOut' },
}

function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div className="app-shell">
      <Toaster position="top-right" />
      {!isAdminRoute && <Navbar />}
      <AnimatePresence mode="wait">
        <motion.main key={location.pathname} {...pageMotion}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/inquiries" element={<AdminInquiries />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/request-quote" element={<RequestQuote />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default App
