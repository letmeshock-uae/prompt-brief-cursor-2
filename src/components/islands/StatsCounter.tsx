import { useEffect, useRef, useState } from 'react'

interface StatItem {
  value: number
  label: string
  suffix?: string
}

interface Props {
  stats: StatItem[]
}

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = value / steps
          let current = 0
          const interval = setInterval(() => {
            current += increment
            if (current >= value) {
              setCount(value)
              clearInterval(interval)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function StatsCounter({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p
            style={{
              fontFamily: 'Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(3rem, 6vw, 5rem)',
              fontWeight: 300,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              color: 'var(--color-primary)',
            }}
          >
            <Counter value={stat.value} suffix={stat.suffix} />
          </p>
          <p
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'var(--color-text-muted)',
              marginTop: '0.5rem',
            }}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}
