import type { ApiMessage } from '../hooks/useTenantAuth.js'

type Props = {
  message: ApiMessage | null
}

export function StatusBanner({ message }: Props) {
  if (!message) {
    return null
  }

  return (
    <div
      className={`status status--${message.type}`}
      role="status"
      aria-live={message.type === 'error' ? 'assertive' : 'polite'}
    >
      {message.text}
    </div>
  )
}
