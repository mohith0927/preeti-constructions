import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const controls = animate(count, value, { duration: 1.6, ease: 'easeOut' })
    return controls.stop
  }, [count, inView, value])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

export default AnimatedCounter
