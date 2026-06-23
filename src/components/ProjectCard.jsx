import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import {
  FiArrowUpRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiMapPin,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { getAssetUrl } from '../services/api'

function ProjectCard({ project, index = 0 }) {
  const [open, setOpen] = useState(false)
  const statusKey = (project.status || '').toLowerCase().replace(/\s+/g, '-')

  const statusColor = {
    completed: 'status-completed',
    ongoing: 'status-ongoing',
    'in-progress': 'status-in-progress',
    planning: 'status-planning',
  }
  const statusClass = statusColor[statusKey] || ''

  const imageSrc = project.image?.startsWith('/') ? project.image : getAssetUrl(project.image)

  return (
    <>
      <motion.article
        className="premium-project-card"
        role="button"
        tabIndex="0"
        aria-label={`View details for ${project.title}`}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        {/* Image Section */}
        <div className="ppc-image-wrapper">
          <img src={imageSrc} alt={project.title} loading="lazy" />
          <div className="ppc-image-overlay" />
          <span className={`ppc-status-badge ${statusClass}`}>
            <span className="ppc-status-dot" />
            {project.status}
          </span>
          <div className="ppc-image-bottom">
            <span className="ppc-category-tag">{project.category}</span>
          </div>
        </div>

        {/* Body Section */}
        <div className="ppc-body">
          <div className="ppc-location">
            <FiMapPin />
            <span>{project.location}</span>
          </div>

          <h3 className="ppc-title">{project.title}</h3>

          <p className="ppc-summary">{project.summary || project.description}</p>

          {/* Metrics Row */}
          <div className="ppc-metrics">
            {project.duration && (
              <div className="ppc-metric">
                <FiClock />
                <div>
                  <span className="ppc-metric-label">Duration</span>
                  <strong>{project.duration}</strong>
                </div>
              </div>
            )}
            {project.projectValue && (
              <div className="ppc-metric">
                <FiDollarSign />
                <div>
                  <span className="ppc-metric-label">Value</span>
                  <strong>{project.projectValue}</strong>
                </div>
              </div>
            )}
          </div>

          {/* Progress Section */}
          <div className="ppc-progress-section">
            <div className="ppc-progress-header">
              <span>Project Completion</span>
              <strong className={project.progress === 100 ? 'ppc-progress-complete' : ''}>
                {project.progress}%
              </strong>
            </div>
            <div className="ppc-progress-track">
              <motion.div
                className={`ppc-progress-fill ${project.progress === 100 ? 'ppc-progress-fill-complete' : ''}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${project.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: 'easeOut', delay: index * 0.08 }}
              />
            </div>
          </div>

          {/* CTA */}
          <button
            className="ppc-view-btn"
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setOpen(true)
            }}
          >
            View Project Details <FiArrowUpRight />
          </button>
        </div>
      </motion.article>

      {/* Detail Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="ppc-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              className="ppc-detail-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`ppc-title-${index}`}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 60 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="ppc-modal-close"
                type="button"
                aria-label="Close project details"
                onClick={() => setOpen(false)}
              >
                <FiX />
              </button>

              {/* Modal Image */}
              <div className="ppc-detail-image">
                <img src={imageSrc} alt={project.title} />
                <div className="ppc-detail-image-overlay" />
              </div>

              {/* Modal Content */}
              <div className="ppc-detail-content">
                <span className={`ppc-status-badge ${statusClass}`}>
                  <span className="ppc-status-dot" />
                  {project.status}
                </span>

                <span className="ppc-detail-category">{project.category}</span>

                <h2 id={`ppc-title-${index}`}>{project.title}</h2>

                <p className="ppc-detail-location-text">
                  <FiMapPin /> {project.location}
                </p>

                <p className="ppc-detail-desc">{project.summary || project.description}</p>

                {/* Detail Metrics Grid */}
                <div className="ppc-detail-metrics-grid">
                  {project.duration && (
                    <div className="ppc-detail-metric-card">
                      <FiCalendar />
                      <span>Duration</span>
                      <strong>{project.duration}</strong>
                    </div>
                  )}
                  {project.projectValue && (
                    <div className="ppc-detail-metric-card">
                      <FiDollarSign />
                      <span>Project Value</span>
                      <strong>{project.projectValue}</strong>
                    </div>
                  )}
                  {project.client && (
                    <div className="ppc-detail-metric-card">
                      <FiUser />
                      <span>Client</span>
                      <strong>{project.client}</strong>
                    </div>
                  )}
                  {project.progress !== undefined && (
                    <div className="ppc-detail-metric-card">
                      <FiCheckCircle />
                      <span>Completion</span>
                      <strong>{project.progress}%</strong>
                    </div>
                  )}
                </div>

                {/* Progress Bar in Modal */}
                <div className="ppc-detail-progress">
                  <div className="ppc-progress-header">
                    <span>Overall Progress</span>
                    <strong>{project.progress}%</strong>
                  </div>
                  <div className="ppc-progress-track ppc-progress-track-modal">
                    <motion.div
                      className={`ppc-progress-fill ${project.progress === 100 ? 'ppc-progress-fill-complete' : ''}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>

                {/* Qualities Grid */}
                <div className="ppc-detail-qualities">
                  {['Quality Execution', 'Safety Standards', 'Transparent Communication', 'Timely Delivery'].map(
                    (item) => (
                      <span key={item}>
                        <FiCheckCircle /> {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ProjectCard
