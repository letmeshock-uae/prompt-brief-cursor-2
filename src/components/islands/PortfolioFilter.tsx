import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'

interface Project {
  slug: string
  title: string
  category: string
  year: number
  location?: string
  coverImage: string
  isPrivate: boolean
  area?: number
}

interface Props {
  projects: Project[]
}

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'residential', label: 'Жилые' },
  { id: 'commercial', label: 'Коммерческие' },
  { id: 'public', label: 'Общественные' },
]

const categoryLabels: Record<string, string> = {
  residential: 'Жилой',
  commercial: 'Коммерческий',
  public: 'Общественный',
}

export default function PortfolioFilter({ projects }: Props) {
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            style={{
              fontFamily: 'DM Sans, Inter, sans-serif',
              fontSize: '0.875rem',
              fontWeight: 500,
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid',
              transition: 'all 200ms ease',
              cursor: 'none',
              borderColor: active === cat.id ? 'var(--color-primary)' : 'var(--color-border)',
              backgroundColor: active === cat.id ? 'var(--color-primary)' : 'transparent',
              color: active === cat.id ? 'white' : 'var(--color-text-muted)',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1], delay: i * 0.04 }}
              style={{
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--color-surface)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
              }}
              className="group"
            >
              <a href={`/portfolio/${project.slug}`} style={{ display: 'block', cursor: 'none' }}>
                <div style={{ aspectRatio: '4/3', overflow: 'hidden', position: 'relative' }}>
                  <motion.img
                    src={project.coverImage}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                    loading="lazy"
                  />
                  {project.isPrivate && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backdropFilter: 'blur(12px)',
                        background: 'var(--color-blur-cover)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <span style={{ fontFamily: 'DM Sans', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted)' }}>
                        Проект по запросу
                      </span>
                    </div>
                  )}
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <p style={{ fontFamily: 'DM Sans, Inter, sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted)' }}>
                    {categoryLabels[project.category]} · {project.year}
                    {project.location ? ` · ${project.location}` : ''}
                  </p>
                  <h3 style={{ marginTop: '0.375rem', fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: '1.25rem', fontWeight: 300, lineHeight: 1.3, color: 'var(--color-text)' }}>
                    {project.title}
                  </h3>
                </div>
              </a>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
