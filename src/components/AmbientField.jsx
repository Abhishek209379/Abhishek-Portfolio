import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

function AmbientField() {
  const reduced = useReducedMotion()
  const x = useMotionValue(typeof window === 'undefined' ? 0 : window.innerWidth * 0.7)
  const y = useMotionValue(typeof window === 'undefined' ? 0 : 180)
  const sx = useSpring(x, { stiffness: 40, damping: 22, mass: 1.1 })
  const sy = useSpring(y, { stiffness: 40, damping: 22, mass: 1.1 })

  useEffect(() => {
    if (reduced) return undefined
    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, x, y])

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-grid" />
      {!reduced && (
        <motion.div className="ambient-orb" style={{ x: sx, y: sy }} />
      )}
    </div>
  )
}

export default AmbientField
