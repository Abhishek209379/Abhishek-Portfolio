import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

function TiltCard({ children, className = '', as = 'article', ...props }) {
  const reduced = useReducedMotion()
  const Tag = motion[as] ?? motion.article
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(0, { stiffness: 220, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 18 })
  const glare = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(232, 184, 109, 0.18), transparent 46%)`

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const onMove = (event) => {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = event.clientX - rect.left
    const py = event.clientY - rect.top
    x.set(px)
    y.set(py)
    rotateY.set((px / rect.width - 0.5) * 10)
    rotateX.set((py / rect.height - 0.5) * -8)
  }

  return (
    <Tag
      className={className}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileHover={
        reduced ? undefined : { y: -6, transition: { type: 'spring', stiffness: 280, damping: 22 } }
      }
      {...props}
    >
      {!reduced && <motion.span className="card-glare" style={{ backgroundImage: glare }} />}
      {children}
    </Tag>
  )
}

export default TiltCard
