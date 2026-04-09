import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, ArrowLeft, ArrowRight } from '@phosphor-icons/react'

interface Props {
  images: string[]
  title: string
}

export default function GalleryGrid({ images, title }: Props) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  const openAt = (i: number) => {
    setCurrent(i)
    setOpen(true)
  }

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))

  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.75rem',
          marginBottom: '2rem',
        }}
      >
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => openAt(i)}
            style={{
              display: 'block',
              aspectRatio: '4/3',
              overflow: 'hidden',
              borderRadius: '8px',
              border: 'none',
              padding: 0,
              cursor: 'none',
              background: 'none',
            }}
          >
            <img
              src={img}
              alt={`${title} — фото ${i + 1}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 500ms cubic-bezier(0.19, 1, 0.22, 1)',
              }}
              onMouseEnter={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => ((e.target as HTMLImageElement).style.transform = 'scale(1)')}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9000,
              backgroundColor: 'var(--color-scrim)',
              backdropFilter: 'blur(4px)',
            }}
          />
          <Dialog.Content
            aria-describedby={undefined}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9001,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              outline: 'none',
            }}
          >
            <Dialog.Title className="sr-only">Галерея проекта</Dialog.Title>

            <Dialog.Close
              aria-label="Закрыть галерею"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                cursor: 'none',
                background: 'rgba(247,244,240,0.1)',
                border: '1px solid rgba(247,244,240,0.2)',
                borderRadius: '50%',
                width: '2.5rem',
                height: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                zIndex: 1,
              }}
            >
              <X size={18} />
            </Dialog.Close>

            <img
              key={current}
              src={images[current]}
              alt={`${title} — фото ${current + 1}`}
              style={{
                maxWidth: '90vw',
                maxHeight: '85vh',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
            />

            <button
              onClick={prev}
              aria-label="Предыдущее"
              style={{
                position: 'absolute',
                left: '1.5rem',
                cursor: 'none',
                background: 'rgba(247,244,240,0.1)',
                border: '1px solid rgba(247,244,240,0.2)',
                borderRadius: '50%',
                width: '2.75rem',
                height: '2.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <ArrowLeft size={20} />
            </button>

            <button
              onClick={next}
              aria-label="Следующее"
              style={{
                position: 'absolute',
                right: '1.5rem',
                cursor: 'none',
                background: 'rgba(247,244,240,0.1)',
                border: '1px solid rgba(247,244,240,0.2)',
                borderRadius: '50%',
                width: '2.75rem',
                height: '2.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <ArrowRight size={20} />
            </button>

            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '50%',
                transform: 'translateX(-50%)',
                fontFamily: 'DM Sans, Inter, sans-serif',
                fontSize: '0.75rem',
                color: 'rgba(247,244,240,0.6)',
                letterSpacing: '0.1em',
              }}
            >
              {current + 1} / {images.length}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
