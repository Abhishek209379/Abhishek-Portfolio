import { motion } from 'motion/react'
import { fadeUp, viewportOnce } from '../lib/motion'

const tags = {
  div: motion.div,
  article: motion.article,
  p: motion.p,
  ul: motion.ul,
  section: motion.section,
}

function Reveal({ children, as = 'div', delay = 0, className = '' }) {
  const Tag = tags[as] ?? motion.div

  return (
    <Tag
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

export default Reveal
