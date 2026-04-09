import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [visible, setVisible] = useState(true)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true)
      setTimeout(() => setVisible(false), 600)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'var(--color-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'opacity 600ms cubic-bezier(0.19, 1, 0.22, 1)',
        opacity: exiting ? 0 : 1,
        pointerEvents: exiting ? 'none' : 'all',
      }}
    >
      <span
        style={{
          fontFamily: 'Cormorant Garamond, Georgia, serif',
          fontSize: '1.5rem',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          color: 'var(--color-text)',
          opacity: exiting ? 0 : 1,
          transition: 'opacity 400ms ease',
        }}
      >
        FL Bureau
      </span>
    </div>
  )
}
