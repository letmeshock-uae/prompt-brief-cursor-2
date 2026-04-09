import * as Accordion from '@radix-ui/react-accordion'
import { Plus, Minus } from '@phosphor-icons/react'

interface Service {
  id: string
  title: string
  description: string
  stages: string[]
  price?: string
}

interface Props {
  services: Service[]
}

export default function ServiceAccordion({ services }: Props) {
  return (
    <Accordion.Root type="single" collapsible className="flex flex-col gap-px">
      {services.map((service) => (
        <Accordion.Item
          key={service.id}
          value={service.id}
          style={{
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <Accordion.Header>
            <Accordion.Trigger
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.5rem 0',
                background: 'none',
                border: 'none',
                cursor: 'none',
                textAlign: 'left',
                gap: '1rem',
              }}
              className="group"
            >
              <div>
                <h3
                  style={{
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: '1.5rem',
                    fontWeight: 300,
                    color: 'var(--color-text)',
                    lineHeight: 1.2,
                  }}
                >
                  {service.title}
                </h3>
                {service.price && (
                  <p
                    style={{
                      fontFamily: 'DM Sans, Inter, sans-serif',
                      fontSize: '0.75rem',
                      color: 'var(--color-primary)',
                      marginTop: '0.25rem',
                      fontWeight: 500,
                    }}
                  >
                    {service.price}
                  </p>
                )}
              </div>
              <span
                style={{
                  flexShrink: 0,
                  width: '2rem',
                  height: '2rem',
                  borderRadius: '50%',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-muted)',
                  transition: 'all 200ms ease',
                }}
                className="accordion-icon"
              >
                <Plus size={16} className="group-data-[state=open]:hidden" />
                <Minus size={16} className="group-data-[state=closed]:hidden" />
              </span>
            </Accordion.Trigger>
          </Accordion.Header>

          <Accordion.Content
            style={{
              overflow: 'hidden',
            }}
            className="accordion-content"
          >
            <div style={{ paddingBottom: '1.5rem' }}>
              <p
                style={{
                  fontFamily: 'DM Sans, Inter, sans-serif',
                  fontSize: '1rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.625,
                  marginBottom: '1.25rem',
                }}
              >
                {service.description}
              </p>

              <p
                style={{
                  fontFamily: 'DM Sans, Inter, sans-serif',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: 'var(--color-text-subtle)',
                  marginBottom: '0.75rem',
                }}
              >
                Этапы работы
              </p>

              <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {service.stages.map((stage, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      fontFamily: 'DM Sans, Inter, sans-serif',
                      fontSize: '0.875rem',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        flexShrink: 0,
                        width: '1.25rem',
                        height: '1.25rem',
                        borderRadius: '50%',
                        border: '1px solid var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.625rem',
                        color: 'var(--color-primary)',
                        fontWeight: 600,
                        marginTop: '0.125rem',
                      }}
                    >
                      {i + 1}
                    </span>
                    {stage}
                  </li>
                ))}
              </ol>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
