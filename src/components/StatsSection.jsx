import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { FiAward, FiBriefcase, FiShield, FiUsers } from 'react-icons/fi'

const stats = [
  {
    icon: FiBriefcase,
    value: 25,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Civil, infrastructure & mechanical projects delivered across Telangana',
  },
  {
    icon: FiAward,
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    description: 'A decade of trusted execution in construction and engineering',
  },
  {
    icon: FiUsers,
    value: 50,
    suffix: '+',
    label: 'Skilled Workers',
    description: 'Experienced engineers, supervisors, and field teams on every project',
  },
  {
    icon: FiShield,
    value: 100,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Consistent quality, safety, and on-time delivery across all projects',
  },
]

function StatCounter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const count = useMotionValue(0)
  const display = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, value, { duration: 2, ease: [0.25, 0.46, 0.45, 0.94] })
    return controls.stop
  }, [count, inView, value])

  return <motion.span ref={ref} className="tsc-value">{display}</motion.span>
}

function StatsSection() {
  return (
    <section className="trust-stats-section">
      <div className="container">
        <motion.div
          className="tsc-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Why Trust Us</span>
          <h2>Numbers that reflect commitment</h2>
          <p>Proven track record of delivering quality construction projects across Telangana with safety, precision, and client satisfaction.</p>
        </motion.div>

        <div className="trust-stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.article
                className="trust-stat-card"
                key={stat.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="tsc-icon-ring">
                  <Icon />
                </div>
                <StatCounter value={stat.value} suffix={stat.suffix} />
                <h3 className="tsc-label">{stat.label}</h3>
                <p className="tsc-desc">{stat.description}</p>
                <div className="tsc-glow" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
