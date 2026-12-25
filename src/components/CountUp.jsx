import { useEffect, useRef } from 'react'
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'

function CountUp({ value, duration = 1.35 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduced = useReducedMotion()
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = match ? match[2] : ''
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0

  const count = useMotionValue(0)
  const display = useTransform(count, (latest) => `${Number(latest).toFixed(decimals)}${suffix}`)

  useEffect(() => {
    if (!inView) return undefined
    if (reduced) {
      count.set(target)
      return undefined
    }
    const controls = animate(count, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    })
    return () => controls.stop()
  }, [inView, reduced, count, target, duration])

  if (!match) return <span>{value}</span>

  return (
    <motion.span ref={ref} className="count-up">
      {display}
    </motion.span>
  )
}

export default CountUp
