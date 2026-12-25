import { motion, useReducedMotion } from 'motion/react'
import { skillGroups } from '../data/content'

const items = skillGroups.flatMap((group) => group.items)

function TechMarquee() {
  const reduced = useReducedMotion()
  const row = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <motion.div
        className="marquee-track"
        animate={reduced ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
      >
        {row.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </motion.div>
    </div>
  )
}

export default TechMarquee
