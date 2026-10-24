import { useMemo } from 'react'
import { decodeText } from '../utils/protect'

const block = (e) => e.preventDefault()

// Renders decoded text word-by-word in non-selectable spans.
// Visible to visitors, but not selectable, copyable, or draggable.
function ProtectedText({ data, className }) {
  const words = useMemo(() => decodeText(data).split(' '), [data])

  return (
    <p
      className={`protected ${className ?? ''}`}
      onCopy={block}
      onCut={block}
      onContextMenu={block}
      onDragStart={block}
    >
      {words.map((word, i) => (
        <span key={i}>{word} </span>
      ))}
    </p>
  )
}

export default ProtectedText
