import { useReveal } from '../hooks/useReveal'

// Wraps any block of content so it fades and slides up the first time
// it scrolls into view. `delay` staggers groups of siblings (in ms).
function Reveal({ children, as: Tag = 'div', delay = 0, className = '' }) {
  const [ref, visible] = useReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  )
}

export default Reveal
