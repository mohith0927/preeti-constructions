import { motion } from 'framer-motion'
import { FiCheckCircle, FiFileText, FiRadio, FiTrendingUp } from 'react-icons/fi'
import { dashboardMetrics } from '../data/siteData'

function DashboardPreview() {
  return (
    <motion.div
      className="dashboard-preview"
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="dashboard-topbar">
        <div>
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <strong>Project Command Center</strong>
        <span>Live</span>
      </div>
      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <span className="active"><FiTrendingUp /> Overview</span>
          <span><FiRadio /> Site Updates</span>
          <span><FiFileText /> Documents</span>
          <span><FiCheckCircle /> Approvals</span>
        </aside>
        <section className="dashboard-main">
          <div className="dashboard-title-row">
            <div>
              <span>Project health</span>
              <strong>Infrastructure delivery overview</strong>
            </div>
            <button type="button">Export report</button>
          </div>
          <div className="metric-grid">
            {dashboardMetrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <motion.div
                  className="metric-card"
                  key={metric.label}
                  animate={{ y: [0, index % 2 ? -5 : 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.25 }}
                >
                  <Icon />
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </motion.div>
              )
            })}
          </div>
          <div className="timeline-panel">
            <div className="timeline-head">
              <strong>Canal Network - Gajwel</strong>
              <span>Week 18</span>
            </div>
            <div className="dashboard-chart">
              {[48, 56, 64, 61, 72, 78, 86].map((height) => (
                <span style={{ height: `${height}%` }} key={height} />
              ))}
            </div>
            {['Earthwork inspection completed', 'Material approval pending', 'Client progress report shared'].map((item, index) => (
              <div className="timeline-item" key={item}>
                <span>{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  )
}

export default DashboardPreview
