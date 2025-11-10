import type { FormEvent } from 'react'
import type { ApiMessage } from '../hooks/useTenantAuth.js'
import { StatusBanner } from './StatusBanner.js'

type Props = {
  email: string
  isSubmitting: boolean
  message: ApiMessage | null
  onEmailChange: (value: string) => void
  onSubmit: () => Promise<void> | void
}

export function ResendConfirmationForm({
  email,
  isSubmitting,
  message,
  onEmailChange,
  onSubmit,
}: Props) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit()
  }

  return (
    <div className="panel__segment" data-testid="resend-form">
      <div className="panel__segment-header">
        <h2 className="panel__title">Reenviar confirmación</h2>
        <p className="panel__subtitle">
          Si el destinatario no recibió el correo inicial, envía un nuevo enlace de activación.
        </p>
      </div>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label className="field">
          <span className="field__label">Correo electrónico</span>
          <div className="field__control">
            <input
              type="email"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              placeholder="persona@empresa.com"
              autoComplete="email"
              required
              disabled={isSubmitting}
            />
          </div>
        </label>
        <div className="actions">
          <button type="submit" className="btn btn--secondary" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Reenviar enlace'}
          </button>
        </div>
        <StatusBanner message={message} />
      </form>
    </div>
  )
}
