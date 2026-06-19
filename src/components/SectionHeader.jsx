import { motion } from 'framer-motion'

function SectionHeader({ eyebrow, title, text, align = 'center' }) {
  return (
    <motion.div
      className={`section-header ${align === 'left' ? 'align-left' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45 }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}

export default SectionHeader
