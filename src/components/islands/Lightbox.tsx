import { useState, useEffect, useCallback } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X, ArrowLeft, ArrowRight } from '@phosphor-icons/react'

interface Props {
  images: string[]
  startIndex?: number
  trigger?: React.ReactNode
}

export default function Lightbox({ images, startIndex = 0, trigger }: Props) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(startIndex)

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
  }, [images.length])

  const next = useCallback(() => {
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))
  }, [images.length])

  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, prev, next])

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        {trigger ?? (
          <button style={{ cursor: 'none', background: 'none', border: 'none', padding: 0 }}>
            Открыть галерею
          </button>
        )}
      </Dialog.Trigger>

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

          {/* Close */}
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
              transition: 'background 200ms',
            }}
          >
            <X size={18} />
          </Dialog.Close>

          {/* Main image */}
          <img
            key={current}
            src={images[current]}
            alt={`Изображение ${current + 1}`}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              objectFit: 'contain',
              borderRadius: '8px',
            }}
          />

          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Предыдущее изображение"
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
              transition: 'background 200ms',
            }}
          >
            <ArrowLeft size={20} />
          </button>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Следующее изображение"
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
              transition: 'background 200ms',
            }}
          >
            <ArrowRight size={20} />
          </button>

          {/* Counter */}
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
  )
}
