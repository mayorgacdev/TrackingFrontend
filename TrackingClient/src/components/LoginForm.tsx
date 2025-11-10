import type { FormEvent } from 'react'
import type { ApiMessage } from '../hooks/useTenantAuth.js'
import { StatusBanner } from './StatusBanner.js'

type Props = {
  email: string
  password: string
  isSubmitting: boolean
  message: ApiMessage | null
  onFieldChange: (field: 'email' | 'password', value: string) => void
  onSubmit: () => Promise<void> | void
}

export function LoginForm({
  email,
  password,
  isSubmitting,
  message,
  onFieldChange,
  onSubmit,
}: Props) {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit()
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate data-testid="login-form">
      <label className="field">
        <span className="field__label">Correo electrónico</span>
        <div className="field__control">
          <input
            type="email"
            value={email}
            onChange={(event) => onFieldChange('email', event.target.value)}
            placeholder="persona@empresa.com"
            autoComplete="email"
            required
            disabled={isSubmitting}
          />
        </div>
      </label>
      <label className="field">
        <span className="field__label">Contraseña</span>
        <div className="field__control">
          <input
            type="password"
            value={password}
            onChange={(event) => onFieldChange('password', event.target.value)}
            autoComplete="current-password"
            required
            disabled={isSubmitting}
          />
        </div>
      </label>
      <StatusBanner message={message} />
      <div className="actions">
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {isSubmitting ? 'Validando...' : 'Iniciar sesión'}
        </button>
      </div>
    </form>
  )
}
