import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiArrowUpRight, FiCheckCircle, FiMapPin, FiX } from 'react-icons/fi'
import { getAssetUrl } from '../services/api'

const demoProjectDetails = {
  infrastructure: {
    title: 'Gajwel Canal Development',
    location: 'Gajwel, Telangana',
    status: 'Completed',
    type: 'Infrastructure Project',
    scope: 'Canal development, site preparation, excavation coordination, concrete works, and quality checks for dependable water infrastructure.',
  },
  'civil construction': {
    title: 'Commercial Complex Development',
    location: 'Hyderabad',
    status: 'Ongoing',
    type: 'Civil Project',
    scope: 'Commercial structural development with planned execution, material coordination, safety supervision, and milestone-based delivery.',
  },
  'civil works': {
    title: 'Commercial Complex Development',
    location: 'Hyderabad',
    status: 'Ongoing',
    type: 'Civil Project',
    scope: 'Commercial structural development with planned execution, material coordination, safety supervision, and milestone-based delivery.',
  },
  'mechanical works': {
    title: 'Industrial Equipment Installation',
    location: 'Sangareddy',
    status: 'Completed',
    type: 'Mechanical Project',
    scope: 'Industrial equipment installation with technical alignment, site safety, commissioning support, and documentation.',
  },
}

function ProjectCard({ project, index = 0 }) {
  const [open, setOpen] = useState(false)
  const statusKey = (project.status || '').toLowerCase().replace(/\s+/g, '-')
  const detail = demoProjectDetails[(project.category || '').toLowerCase()] || {
    title: project.title,
    location: project.location,
    status: project.status,
    type: project.category,
    scope: project.summary || project.description,
  }

  return (
    <>
      <motion.article
        className="project-card clickable-project-card"
        role="button"
        tabIndex="0"
        aria-label={`View details for ${detail.title}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        whileHover={{ y: -8 }}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setOpen(true)
          }
        }}
      >
        <div className="project-image">
          <img src={getAssetUrl(project.image)} alt={project.title} />
          <span className={`status-badge status-${statusKey}`}>{project.status}</span>
        </div>
        <div className="project-body">
          <div className="project-card-topline">
            <div className="project-meta"><FiMapPin /> {project.location}</div>
            <span>{project.category}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary || project.description}</p>
          <div className="progress-row">
            <span>Execution progress</span>
            <strong>{project.progress}%</strong>
          </div>
          <div className="progress-track">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${project.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </div>
          <button className="text-action" type="button" onClick={(event) => { event.stopPropagation(); setOpen(true) }}>
            View project details <FiArrowUpRight />
          </button>
        </div>
      </motion.article>

      {open && (
        <div className="project-modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <motion.aside
            className="project-detail-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${index}`}
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setOpen(false)}>
              <FiX />
            </button>
            <img src={getAssetUrl(project.image)} alt={detail.title} />
            <span className={`status-badge status-${detail.status.toLowerCase().replace(/\s+/g, '-')}`}>{detail.status}</span>
            <small>{detail.type}</small>
            <h2 id={`project-title-${index}`}>{detail.title}</h2>
            <p className="project-detail-location"><FiMapPin /> {detail.location}</p>
            <p>{detail.scope}</p>
            <div className="project-detail-grid">
              {['Quality execution', 'Safety standards', 'Transparent communication', 'Timely delivery'].map((item) => (
                <span key={item}><FiCheckCircle /> {item}</span>
              ))}
            </div>
          </motion.aside>
        </div>
      )}
    </>
  )
}

export default ProjectCard
