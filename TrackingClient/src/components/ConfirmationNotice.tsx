import { useCallback } from 'react'
import type { ApiMessage } from '../hooks/useTenantAuth.js'
import { StatusBanner } from './StatusBanner.js'

type Props = {
  email: string
  tenantName?: string
  isResending: boolean
  message: ApiMessage | null
  onResend: () => Promise<void> | void
  onRegisterAnother: () => void
  onLogin: () => void
}

export function ConfirmationNotice({
  email,
  tenantName,
  isResending,
  message,
  onResend,
  onRegisterAnother,
  onLogin,
}: Props) {
  const handleResend = useCallback(async () => {
    if (isResending) {
      return
    }
    await onResend()
  }, [isResending, onResend])

  return (
    <div className="confirmation" data-testid="confirmation-notice">
      <h2 className="confirmation__title">Te enviamos un correo</h2>
      <p className="confirmation__text">
        Compartimos un enlace de confirmación con <strong>{email}</strong>
        {tenantName ? ` para ${tenantName}.` : '.'}
      </p>
      <p className="confirmation__hint">
        Revisa tu bandeja de entrada en los próximos minutos. Si no lo ves, verifica la carpeta de
        spam o promociones.
      </p>
      <p className="confirmation__resend">
        ¿No llegó?{' '}
        <button
          type="button"
          className="link-button"
          onClick={handleResend}
          disabled={isResending}
        >
          {isResending ? 'Reenviando...' : 'Reenviar enlace'}
        </button>
      </p>
      <StatusBanner message={message} />
      <div className="actions">
        <button type="button" className="btn btn--primary" onClick={onLogin}>
          Iniciar sesión
        </button>
        <button type="button" className="btn btn--ghost" onClick={onRegisterAnother}>
          Registrar otra cuenta
        </button>
      </div>
    </div>
  )
}
