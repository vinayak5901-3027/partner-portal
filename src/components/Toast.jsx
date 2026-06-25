import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className={`toast ${type === 'error' ? 'error' : ''}`}>
      <span style={{ marginRight: 8 }}>{type === 'error' ? 'X' : 'OK'}</span>
      {message}
    </div>
  )
}
