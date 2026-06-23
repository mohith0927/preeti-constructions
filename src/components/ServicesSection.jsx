import { motion } from 'framer-motion'
import {
  FiBriefcase,
  FiHome,
  FiMap,
  FiMapPin,
  FiSettings,
  FiTruck,
} from 'react-icons/fi'
import SectionHeader from './SectionHeader'

const services = [
  {
    title: 'Civil Construction',
    description: 'High-quality structural works, commercial buildings, and robust concrete structures delivered with engineering precision.',
    icon: FiHome,
  },
  {
    title: 'Infrastructure Development',
    description: 'Large-scale public and private infrastructure projects, including utility networks, bridges, and site development.',
    icon: FiMap,
  },
  {
    title: 'Earthwork & Excavation',
    description: 'Heavy earth-moving, site clearing, grading, and deep excavation handled with advanced machinery and strict safety protocols.',
    icon: FiTruck,
  },
  {
    title: 'Residential & Commercial Buildings',
    description: 'End-to-end execution of multi-story residential complexes and commercial spaces designed for longevity.',
    icon: FiBriefcase,
  },
  {
    title: 'Road & Highway Development',
    description: 'Construction and expansion of robust road networks, highways, and transport corridors with durable materials.',
    icon: FiMapPin,
  },
  {
    title: 'Mechanical Works',
    description: 'Industrial fabrication, heavy equipment installation, alignment, and specialized mechanical engineering solutions.',
    icon: FiSettings,
  },
]

function ServicesSection() {
  return (
    <section className="premium-services-section">
      <div className="container">
        <SectionHeader
          eyebrow="Our Core Expertise"
          title="A construction partner built around quality, safety, and timely delivery"
          text="PREETI CONSTRUCTIONS combines engineering discipline, practical site supervision, and dependable project handover across all our service areas."
        />
        <div className="premium-services-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                className="premium-service-card"
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              >
                <div className="psc-icon-wrapper">
                  <Icon />
                </div>
                <h3 className="psc-title">{service.title}</h3>
                <p className="psc-description">{service.description}</p>
                <div className="psc-glow-hover" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
