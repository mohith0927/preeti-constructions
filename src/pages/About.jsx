import { motion } from 'framer-motion'
import { FiCheckCircle, FiEye, FiFlag, FiShield, FiTarget, FiTool } from 'react-icons/fi'
import SectionHeader from '../components/SectionHeader'
import { values } from '../data/siteData'

function About() {
  const expertise = [
    'Civil and structural construction',
    'Canal, road, utility, and site infrastructure',
    'Industrial mechanical works and installation support',
    'Government and institutional project coordination',
    'Quality inspections, safety controls, and milestone reporting',
    'Timely handover through disciplined planning',
  ]

  return (
    <>
      <section className="page-hero blueprint-bg">
        <div className="container">
          <span className="eyebrow">About</span>
          <h1>Engineering reliability for civil, infrastructure, and mechanical works.</h1>
          <p>Preeti Constructions specializes in civil, infrastructure, and mechanical projects across residential, commercial, and government sectors.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Company Overview"
              title="Dependable engineering solutions for long-term trust"
              text="Preeti Constructions specializes in civil, infrastructure, and mechanical projects across residential, commercial, and government sectors. The company is committed to quality execution, safety standards, transparent communication, and timely project delivery. With expertise in canal development, structural construction, and industrial works, the organization focuses on building long-term trust through dependable engineering solutions."
            />
            <div className="about-proof-list">
              {expertise.map((item) => (
                <span key={item}><FiCheckCircle /> {item}</span>
              ))}
            </div>
          </div>
          <div className="image-tile">
            <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=84" alt="Construction team and infrastructure project site" />
            <img src="https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=84" alt="Civil infrastructure construction project" />
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container mission-grid">
          {[
            { icon: FiTarget, title: 'Mission', text: 'To deliver high-quality construction and infrastructure projects through disciplined planning, strong supervision, and transparent communication.' },
            { icon: FiEye, title: 'Vision', text: 'To be recognized as a trusted engineering partner for durable infrastructure, safe work practices, and reliable project delivery.' },
            { icon: FiFlag, title: 'Core Values', text: 'Quality, safety, accountability, timely delivery, and long-term client trust guide every project decision.' },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article className="info-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Icon />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="container values-panel">
          <SectionHeader eyebrow="Operating Principles" title="What clients can expect" text="Every engagement is shaped by engineering discipline, safety awareness, clear communication, and respect for committed timelines." />
          <div className="value-list">
            {values.map((value) => <span key={value}>{value}</span>)}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container commitment-grid">
          {[
            { icon: FiShield, title: 'Safety Standards', text: 'Site activities are planned with worker safety, compliance awareness, and controlled execution in mind.' },
            { icon: FiTool, title: 'Construction Expertise', text: 'Civil, infrastructure, and mechanical teams coordinate around practical buildability and quality outcomes.' },
            { icon: FiCheckCircle, title: 'Client Trust', text: 'Progress visibility, honest communication, and accountable delivery help clients stay confident from start to finish.' },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <motion.article className="info-card" key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <Icon />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </motion.article>
            )
          })}
        </div>
      </section>
    </>
  )
}

export default About
