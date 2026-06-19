import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowRight,
  FiBarChart2,
  FiCamera,
  FiCheckCircle,
  FiClipboard,
  FiClock,
  FiFileText,
  FiFolder,
  FiLayers,
  FiMapPin,
  FiSend,
  FiShield,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AnimatedCounter from '../components/AnimatedCounter'
import DashboardPreview from '../components/DashboardPreview'
import ProjectCard from '../components/ProjectCard'
import SectionHeader from '../components/SectionHeader'
import { company, reasons } from '../data/siteData'
import { fetchDashboardStats, fetchProjects, submitInquiry } from '../services/api'

const extendedStats = [
  { label: 'Projects Completed', value: 24, suffix: '+' },
  { label: 'Years Experience', value: 12, suffix: '+' },
  { label: 'Client Satisfaction', value: 98, suffix: '%' },
  { label: 'Clients Served', value: 18, suffix: '+' },
]

const topStats = [
  { label: 'Projects Completed', value: 24, suffix: '+' },
  { label: 'Ongoing Projects', value: 8, suffix: '+' },
  { label: 'Total Projects', value: 32, suffix: '+' },
  { label: 'Client Count', value: 18, suffix: '+' },
]

const workflowSteps = [
  { icon: FiClipboard, title: 'Planning', text: 'Scope, site requirements, resources, and schedule are aligned before execution begins.' },
  { icon: FiLayers, title: 'Design', text: 'Drawings, methods, and technical requirements are reviewed for practical buildability.' },
  { icon: FiZap, title: 'Execution', text: 'Field teams coordinate materials, manpower, and site progress with disciplined supervision.' },
  { icon: FiShield, title: 'Quality Inspection', text: 'Work is checked against quality, safety, and project specification standards.' },
  { icon: FiCheckCircle, title: 'Client Approval', text: 'Milestones are reviewed with transparent communication and clear documentation.' },
  { icon: FiFileText, title: 'Project Handover', text: 'Completion records, final checks, and handover details are closed professionally.' },
]

const testimonials = [
  { name: 'Mohith Kuruva', location: 'Hyderabad, Telangana', text: 'Preeti Constructions completed our project with professionalism, quality workmanship, and timely delivery.' },
  { name: 'G. Spandana', location: 'Warangal, Telangana', text: 'The team maintained excellent construction standards and clear communication throughout the project.' },
  { name: 'K. Sameera', location: 'Bhongir, Telangana', text: 'Professional project management and outstanding attention to quality.' },
  { name: 'Ravi Kumar', location: 'Hyderabad, Telangana', text: 'The project was completed ahead of schedule and exceeded expectations.' },
  { name: 'Suresh Reddy', location: 'Karimnagar, Telangana', text: 'Excellent site supervision and high-quality execution.' },
  { name: 'Lakshmi Devi', location: 'Nalgonda, Telangana', text: 'The team handled every stage professionally and maintained strong safety standards.' },
  { name: 'Mahesh Goud', location: 'Gajwel, Telangana', text: 'Highly recommended for infrastructure and civil construction projects.' },
  { name: 'Priya Sharma', location: 'Hyderabad, Telangana', text: 'Outstanding client support and transparent project communication.' },
  { name: 'Ramesh Naik', location: 'Sangareddy, Telangana', text: 'Strong technical expertise and reliable project delivery.' },
  { name: 'Anil Kumar', location: 'Medchal, Telangana', text: 'Dependable construction partner with excellent engineering capabilities.' },
]

const portalModules = [
  { icon: FiTrendingUp, title: 'Project Progress', text: 'Milestone tracking, delays, dependencies, and execution health.' },
  { icon: FiCamera, title: 'Site Photos', text: 'Daily site evidence organized by project phase and location.' },
  { icon: FiCheckCircle, title: 'Approvals', text: 'Client approvals, inspection notes, and pending review actions.' },
  { icon: FiFileText, title: 'Reports', text: 'Weekly progress reports and stakeholder-ready summaries.' },
  { icon: FiFolder, title: 'Documents', text: 'Drawings, BOQs, invoices, and completion certificates in one place.' },
]

const galleryCategories = [
  {
    title: 'Infrastructure Projects',
    category: 'Infrastructure',
    label: 'Canals, roads, utilities',
    description: 'Canal networks, road upgrades, site development, and utility corridors delivered with clear progress tracking.',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1100&q=80',
  },
  {
    title: 'Civil Construction',
    category: 'Civil Works',
    label: 'Commercial and structural works',
    description: 'Commercial buildings, structural execution, quality checks, and client-ready milestone documentation.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=80',
  },
  {
    title: 'Mechanical Works',
    category: 'Mechanical',
    label: 'Industrial fabrication and installation',
    description: 'Fabrication, equipment alignment, industrial maintenance, and safety-first execution workflows.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1100&q=80',
  },
]

function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([])
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })
  const [inquiryStatus, setInquiryStatus] = useState('')

  useEffect(() => {
    async function loadHomeData() {
      try {
        const [projectsData] = await Promise.all([fetchProjects(), fetchDashboardStats()])
        setFeaturedProjects(projectsData.slice(0, 3))
      } catch (error) {
        console.error('Unable to load homepage API data:', error)
      }
    }

    loadHomeData()
  }, [])

  const handleInquiryChange = (event) => {
    const { name, value } = event.target
    setInquiryForm((current) => ({ ...current, [name]: value }))
  }

  const handleInquirySubmit = async (event) => {
    event.preventDefault()
    setInquiryStatus('Submitting inquiry...')

    try {
      await submitInquiry({
        name: inquiryForm.name,
        email: inquiryForm.email,
        phone: inquiryForm.phone,
        source: 'Homepage Inquiry',
        message: inquiryForm.projectType
          ? `[${inquiryForm.projectType}] ${inquiryForm.message}`
          : inquiryForm.message,
      })
      setInquiryForm({ name: '', email: '', phone: '', projectType: '', message: '' })
      setInquiryStatus('Inquiry submitted successfully. Our team will contact you soon.')
    } catch (error) {
      setInquiryStatus(error.response?.data?.message || 'Unable to submit inquiry right now.')
    }
  }

  return (
    <>
      <section className="hero-section blueprint-bg">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <span className="eyebrow">Civil + Infrastructure Engineering</span>
            <h1>PREETI CONSTRUCTIONS builds with precision, accountability, and trust.</h1>
            <p>{company.platform}</p>
            <div className="capability-strip">
              <span><FiZap /> Fast field coordination</span>
              <span><FiShield /> Safety-led execution</span>
              <span><FiLayers /> Infrastructure expertise</span>
            </div>
            <div className="hero-actions">
              <Link to="/request-quote" className="btn btn-gold">
                Request Quote <FiArrowRight />
              </Link>
              <Link to="/projects" className="btn btn-outline">
                View Projects
              </Link>
            </div>
            <div className="hero-trust">
              <span><FiCheckCircle /> Live progress visibility</span>
              <span><FiCheckCircle /> Client-ready reports</span>
            </div>
          </motion.div>

          <motion.div
            className="hero-dashboard"
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.12 }}
          >
            <div className="hero-site-visual">
              <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1300&q=82" alt="Premium construction site with infrastructure works" />
              <div>
                <span>Field Execution</span>
                <strong>Built for civil, infrastructure, and mechanical delivery.</strong>
              </div>
            </div>
            <div className="hero-dashboard-top">
              <div>
                <span>Project Analytics</span>
                <strong>Gajwel Canal Network</strong>
              </div>
              <span className="live-pill">Live Sync</span>
            </div>

            <div className="hero-analytics-grid">
              {[
                { icon: FiBarChart2, value: '72%', label: 'Overall Progress' },
                { icon: FiTrendingUp, value: '+18%', label: 'Weekly Velocity' },
                { icon: FiUsers, value: '14', label: 'Active Teams' },
                { icon: FiClock, value: '06', label: 'Pending Reviews' },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    className="hero-analytics-card"
                    key={item.label}
                    animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 }}
                  >
                    <Icon />
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </motion.div>
                )
              })}
            </div>

            <div className="hero-dashboard-panel">
              <div className="panel-heading">
                <span>Completion Statistics</span>
                <strong>Phase-wise tracking</strong>
              </div>
              {[
                { label: 'Excavation', value: 92 },
                { label: 'Concrete Lining', value: 74 },
                { label: 'Quality Inspection', value: 68 },
                { label: 'Client Documentation', value: 81 },
              ].map((item, index) => (
                <div className="hero-progress-row" key={item.label}>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}%</strong>
                  </div>
                  <div className="hero-progress-track">
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.45 + index * 0.12 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-completion-card">
              <div>
                <span>Project Completion</span>
                <strong>72%</strong>
              </div>
              <motion.div
                className="completion-ring"
                animate={{ rotate: [0, 2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span>28%</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          {topStats.map((stat) => (
            <motion.div className="stat-card" key={stat.label} whileHover={{ y: -5 }}>
              <small>Platform Metric</small>
              <strong><AnimatedCounter value={stat.value} suffix={stat.suffix} /></strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Featured Projects"
            title="Project work presented with clarity and confidence"
            text="Every project card highlights location, category, delivery status, and progress so clients can understand execution at a glance."
          />
          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="A construction partner built around quality, safety, and timely delivery"
            text="PREETI CONSTRUCTIONS combines engineering discipline, practical site supervision, clear communication, and dependable project handover."
          />
          <div className="reason-grid">
            {reasons.map((reason, index) => {
              const Icon = reason.icon
              return (
                <motion.article
                  className="reason-card"
                  key={reason.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <Icon />
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section platform-section blueprint-bg">
        <div className="container platform-grid">
          <SectionHeader
            align="left"
            eyebrow="Project Visibility"
            title="A modern operating view for serious construction work"
            text="Progress, activity, documentation, and approvals are organized with the clarity expected by project owners and engineering teams."
          />
          <DashboardPreview />
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">Start a Project</span>
            <h2>Plan your next civil, mechanical, or infrastructure project with a dependable delivery team.</h2>
          </div>
          <Link to="/request-quote" className="btn btn-gold">Request Quote <FiArrowRight /></Link>
        </div>
      </section>

      <section className="section premium-stats-section">
        <div className="container">
          <SectionHeader
            eyebrow="Operational Scale"
            title="Performance signals that build client confidence"
            text="A concise view of delivery capability, field experience, and long-term trust."
          />
          <div className="premium-stats-grid">
            {extendedStats.map((stat, index) => (
              <motion.article
                className="premium-stat-card"
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong><AnimatedCounter value={stat.value} suffix={stat.suffix} /></strong>
                <p>{stat.label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section workflow-section blueprint-bg">
        <div className="container">
          <SectionHeader
            eyebrow="Construction Workflow"
            title="A disciplined path from planning to handover"
            text="Every stage is structured for accountability, quality control, safety, progress visibility, and client approval."
          />
          <div className="workflow-timeline">
            {workflowSteps.map((step, index) => (
              <motion.article
                className="workflow-step"
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.42, delay: index * 0.07 }}
              >
                <step.icon />
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section client-portal-section">
        <div className="container">
          <div className="client-portal-card">
            <div className="portal-feature-panel">
              <SectionHeader
                align="left"
                eyebrow="Client Communication"
                title="Clear reporting for decisions, not just updates"
                text="Clients can review progress, photos, approvals, reports, and documents through a software-style project workspace."
              />
              <div className="portal-module-list">
                {portalModules.map((module, index) => {
                  const Icon = module.icon
                  return (
                    <motion.article
                      className="portal-module"
                      key={module.title}
                      initial={{ opacity: 0, x: -18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.38, delay: index * 0.06 }}
                    >
                      <Icon />
                      <div>
                        <h3>{module.title}</h3>
                        <p>{module.text}</p>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
            <motion.div
              className="client-dashboard-card"
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="client-dashboard-top">
              <div>
                <span>Client Workspace</span>
                <strong>Commercial Building - Hyderabad</strong>
              </div>
              <span>72% Complete</span>
              </div>
              <div className="client-dashboard-progress">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: '72%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
              <div className="client-dashboard-grid">
                {portalModules.slice(0, 4).map((module, index) => {
                  const Icon = module.icon
                  return (
                    <motion.div
                      className="client-dashboard-tile"
                      key={module.title}
                      animate={{ y: [0, index % 2 ? 4 : -4, 0] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 }}
                    >
                      <Icon />
                      <strong>{module.title}</strong>
                      <span>{index === 0 ? 'Live' : `${index + 2} items`}</span>
                    </motion.div>
                  )
                })}
              </div>
              <div className="document-strip">
                {['BOQ.pdf', 'Inspection Report', 'Site Photos', 'Invoice Draft'].map((document) => (
                  <span key={document}><FiClipboard /> {document}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <SectionHeader
            eyebrow="Project Gallery"
            title="Explore core construction capabilities"
            text="Infrastructure, civil, and mechanical work are organized as clear category gateways for faster project review."
          />
          <div className="premium-gallery-grid">
            {galleryCategories.map((category, index) => (
              <motion.article
                className="premium-gallery-card"
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <img src={category.image} alt={category.title} />
                <div>
                  <span>{category.category}</span>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <button type="button">View category <FiArrowRight /></button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section inquiry-section">
        <div className="container inquiry-grid">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Project Inquiry"
              title="Tell us what you want to build"
              text="Share your scope, location, timeline, and requirements. The team can respond with a practical next step."
            />
            <div className="inquiry-points">
              <span><FiCheckCircle /> Civil, infrastructure, and mechanical enquiries</span>
              <span><FiCheckCircle /> Quote-ready project information</span>
              <span><FiCheckCircle /> Client portal onboarding path</span>
            </div>
          </div>
          <motion.form
            className="form-panel premium-inquiry-form"
            onSubmit={handleInquirySubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
          >
            <div className="form-row">
              <label>Name<input name="name" type="text" placeholder="Your full name" value={inquiryForm.name} onChange={handleInquiryChange} required /></label>
              <label>Email<input name="email" type="email" placeholder="name@example.com" value={inquiryForm.email} onChange={handleInquiryChange} required /></label>
            </div>
            <div className="form-row">
              <label>Phone<input name="phone" type="tel" placeholder="+91" value={inquiryForm.phone} onChange={handleInquiryChange} /></label>
              <label>Project Type<select name="projectType" value={inquiryForm.projectType} onChange={handleInquiryChange}><option value="" disabled>Select type</option><option>Infrastructure</option><option>Civil Construction</option><option>Mechanical Works</option><option>Government Project</option></select></label>
            </div>
            <label>Message<textarea name="message" rows="5" placeholder="Share location, scope, timeline, and project requirements" value={inquiryForm.message} onChange={handleInquiryChange} required /></label>
            {inquiryStatus && <p className="form-status">{inquiryStatus}</p>}
            <button className="btn btn-gold" type="submit">Submit Inquiry <FiSend /></button>
          </motion.form>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <SectionHeader
            eyebrow="Client Testimonials"
            title="Trusted by clients across Telangana"
            text="Reviews from residential, commercial, civil, infrastructure, and mechanical project clients."
          />
          <div className="testimonial-carousel" aria-label="Client testimonial carousel">
            <div className="testimonial-track">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <article className="testimonial-card" key={`${testimonial.name}-${index}`}>
                  <div className="star-row" aria-label="5 star rating">
                    {[1, 2, 3, 4, 5].map((star) => <FiStar key={star} />)}
                  </div>
                  <p>"{testimonial.text}"</p>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span><FiMapPin /> {testimonial.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow">Ready to Build?</span>
            <h2>Ready to Build Your Next Project?</h2>
            <p>Partner with Preeti Constructions for reliable civil, infrastructure, and mechanical engineering solutions.</p>
          </div>
          <div className="final-cta-actions">
            <Link to="/request-quote" className="btn btn-gold">Request Quote <FiArrowRight /></Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
