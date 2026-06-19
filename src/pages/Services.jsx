import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import { services } from '../data/siteData'

function Services() {
  return (
    <>
      <section className="page-hero blueprint-bg">
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1>Civil, mechanical, infrastructure, and government project execution.</h1>
          <p>Preeti Constructions supports practical engineering delivery across site development, structural works, utilities, mechanical execution, and public-sector requirements.</p>
        </div>
      </section>

      <section className="section">
        <div className="container service-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Icon />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/request-quote">Discuss requirement <FiArrowRight /></Link>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="section soft-section">
        <div className="container process-panel">
          <SectionHeader eyebrow="Delivery Model" title="A disciplined workflow from enquiry to handover" />
          <div className="process-steps">
            {['Requirement', 'Estimate', 'Planning', 'Execution', 'Progress Review', 'Handover'].map((step, index) => (
              <motion.div key={step} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
