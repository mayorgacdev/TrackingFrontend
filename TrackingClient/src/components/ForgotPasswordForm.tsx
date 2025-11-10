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

export function ForgotPasswordForm({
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
    <form
      className="form"
      onSubmit={handleSubmit}
      noValidate
      data-testid="forgot-password-form"
    >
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
      <StatusBanner message={message} />
      <div className="actions">
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Enviando...' : 'Enviar instrucciones'}
        </button>
      </div>
    </form>
  )
}
