import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'

const schema = z.object({
  name: z.string().min(2, 'Введите имя'),
  phone: z.string().min(10, 'Введите телефон').optional().or(z.literal('')),
  email: z.string().email('Некорректный email'),
  projectType: z.enum(['residential', 'commercial', 'public', 'consultation'], {
    required_error: 'Выберите тип проекта',
  }),
  message: z.string().min(10, 'Сообщение слишком короткое').max(2000),
  subject: z.string().optional(),
})

type FormData = z.infer<typeof schema>

interface Props {
  prefilledSubject?: string
}

type State = 'idle' | 'loading' | 'success' | 'error'

export default function ContactForm({ prefilledSubject }: Props) {
  const [state, setState] = useState<State>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { subject: prefilledSubject ?? '' },
  })

  const onSubmit = async (data: FormData) => {
    setState('loading')
    try {
      const formData = new FormData()
      Object.entries(data).forEach(([k, v]) => formData.append(k, v ?? ''))

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(Object.fromEntries(formData) as Record<string, string>).toString(),
      })

      if (res.ok) {
        setState('success')
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        style={{
          padding: '3rem',
          textAlign: 'center',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-surface)',
        }}
      >
        <p
          style={{
            fontFamily: 'Cormorant Garamond, Georgia, serif',
            fontSize: '1.875rem',
            fontWeight: 300,
            color: 'var(--color-text)',
            marginBottom: '0.75rem',
          }}
        >
          Спасибо!
        </p>
        <p
          style={{
            fontFamily: 'DM Sans, Inter, sans-serif',
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.6,
          }}
        >
          Мы получили ваш запрос и свяжемся в течение одного рабочего дня.
        </p>
      </div>
    )
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '1.25rem 1rem 0.5rem',
    background: 'transparent',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    fontFamily: 'DM Sans, Inter, sans-serif',
    fontSize: '1rem',
    color: 'var(--color-text)',
    outline: 'none',
    transition: 'border-color 200ms',
  }

  const labelStyle: React.CSSProperties = {
    fontFamily: 'DM Sans, Inter, sans-serif',
    fontSize: '0.75rem',
    color: 'var(--color-text-muted)',
    display: 'block',
    marginBottom: '0.375rem',
  }

  const errorStyle: React.CSSProperties = {
    fontFamily: 'DM Sans',
    fontSize: '0.75rem',
    color: 'var(--color-error)',
    marginTop: '0.25rem',
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      name="contact"
      method="POST"
      data-netlify="true"
      style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
    >
      <input type="hidden" name="form-name" value="contact" />
      <input type="hidden" {...register('subject')} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Имя *</label>
          <input
            {...register('name')}
            placeholder="Ваше имя"
            style={inputStyle}
          />
          {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
        </div>

        <div>
          <label style={labelStyle}>Телефон</label>
          <input
            {...register('phone')}
            placeholder="+7 (___) ___-__-__"
            type="tel"
            style={inputStyle}
          />
          {errors.phone && <p style={errorStyle}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label style={labelStyle}>Email *</label>
        <input
          {...register('email')}
          type="email"
          placeholder="your@email.com"
          style={inputStyle}
        />
        {errors.email && <p style={errorStyle}>{errors.email.message}</p>}
      </div>

      <div>
        <label style={labelStyle}>Тип проекта *</label>
        <select
          {...register('projectType')}
          style={{ ...inputStyle, paddingTop: '0.75rem', paddingBottom: '0.75rem' }}
        >
          <option value="">Выберите тип проекта</option>
          <option value="residential">Жилой</option>
          <option value="commercial">Коммерческий</option>
          <option value="public">Общественный</option>
          <option value="consultation">Консультация</option>
        </select>
        {errors.projectType && <p style={errorStyle}>{errors.projectType.message}</p>}
      </div>

      <div>
        <label style={labelStyle}>Сообщение *</label>
        <textarea
          {...register('message')}
          placeholder="Расскажите о вашем проекте..."
          rows={5}
          style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
        />
        {errors.message && <p style={errorStyle}>{errors.message.message}</p>}
      </div>

      {state === 'error' && (
        <p style={{ ...errorStyle, textAlign: 'center' }}>
          Произошла ошибка. Попробуйте ещё раз или напишите на hello@fl-bureau.ru
        </p>
      )}

      <button
        type="submit"
        disabled={state === 'loading'}
        style={{
          padding: '1rem 2rem',
          borderRadius: 'var(--radius-full)',
          background: state === 'loading' ? 'var(--color-primary-dim)' : 'var(--color-primary)',
          border: 'none',
          color: 'white',
          fontFamily: 'DM Sans, Inter, sans-serif',
          fontSize: '0.875rem',
          fontWeight: 500,
          letterSpacing: '0.05em',
          cursor: state === 'loading' ? 'wait' : 'none',
          transition: 'background 300ms, transform 150ms',
          alignSelf: 'flex-start',
        }}
      >
        {state === 'loading' ? 'Отправка...' : 'Отправить запрос'}
      </button>
    </form>
  )
}
