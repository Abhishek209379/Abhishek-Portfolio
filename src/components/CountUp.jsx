import { useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'

// Animates "20%", "5+", "6" style values by counting the numeric part
// up from zero once the element scrolls into view, keeping any suffix.
function CountUp({ value, duration = 1200 }) {
  const [ref, visible] = useReveal()
  const [display, setDisplay] = useState(value)

  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const target = match ? parseFloat(match[1]) : null
  const suffix = match ? match[2] : ''
  const decimals = match && match[1].includes('.') ? match[1].split('.')[1].length : 0

  useEffect(() => {
    if (!visible || target === null) return undefined

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplay(`${target}${suffix}`)
      return undefined
    }

    let frame
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      const current = (target * eased).toFixed(decimals)
      setDisplay(`${current}${suffix}`)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, target, suffix, decimals, duration])

  return (
    <span ref={ref} className="count-up">
      {target === null ? value : display}
    </span>
  )
}

export default CountUp
