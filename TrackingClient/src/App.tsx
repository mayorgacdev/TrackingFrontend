import { useMemo } from 'react'
import {
  ConfirmationNotice,
  ForgotPasswordForm,
  LoginForm,
  RegisterForm,
  TenantSelector,
} from './components/index.js'
import { useTenantAuth } from './hooks/useTenantAuth.js'
import './App.css'

function App() {
  const {
    tenants,
    tenantId,
    setTenantId,
    selectedTenant,
    stage,
    loginState,
    registerState,
    forgotState,
    resendFeedback,
    lastRegisteredEmail,
    updateLoginField,
    updateRegisterField,
    updateForgotEmail,
    login,
    register,
    forgotPassword,
    resendConfirmation,
    goToLogin,
    goToRegister,
    goToForgot,
  } = useTenantAuth()

  const tenantName = selectedTenant?.name ?? ''

  const headerCopy = useMemo(() => {
    switch (stage) {
      case 'login':
        return {
          title: 'Bienvenido de vuelta',
          subtitle: 'Ingresa con tu cuenta para comenzar a monitorear en Skopos Tracking.',
        }
      case 'register':
        return {
          title: 'Crear una cuenta',
          subtitle: 'Registra a un nuevo usuario y enviaremos un enlace de confirmación.',
        }
      case 'forgot':
        return {
          title: 'Recupera tu acceso',
          subtitle:
            'Te enviaremos instrucciones para restablecer la contraseña del correo indicado.',
        }
      case 'register-confirmation':
        return {
          title: 'Confirma tu correo',
          subtitle:
            'Ya enviamos el enlace de activación. Revisa tu bandeja o reenvía el correo si lo necesitas.',
        }
      default:
        return {
          title: 'Autenticación',
          subtitle: '',
        }
    }
  }, [stage])

  const body = useMemo(() => {
    switch (stage) {
      case 'login':
        return (
          <LoginForm
            email={loginState.email}
            password={loginState.password}
            isSubmitting={loginState.isSubmitting}
            message={loginState.message}
            onFieldChange={updateLoginField}
            onSubmit={login}
          />
        )
      case 'register':
        return (
          <RegisterForm
            email={registerState.email}
            password={registerState.password}
            confirmPassword={registerState.confirmPassword}
            isSubmitting={registerState.isSubmitting}
            message={registerState.message}
            onFieldChange={updateRegisterField}
            onSubmit={register}
          />
        )
      case 'forgot':
        return (
          <ForgotPasswordForm
            email={forgotState.email}
            isSubmitting={forgotState.isSubmitting}
            message={forgotState.message}
            onEmailChange={updateForgotEmail}
            onSubmit={forgotPassword}
          />
        )
      case 'register-confirmation':
      default:
        return (
          <ConfirmationNotice
            email={lastRegisteredEmail}
            tenantName={tenantName}
            isResending={resendFeedback.isSubmitting}
            message={resendFeedback.message}
            onResend={resendConfirmation}
            onRegisterAnother={goToRegister}
            onLogin={() => goToLogin(lastRegisteredEmail)}
          />
        )
    }
  }, [
    stage,
    loginState,
    registerState,
    forgotState,
    resendFeedback,
    lastRegisteredEmail,
    tenantName,
    updateLoginField,
    updateRegisterField,
    updateForgotEmail,
    login,
    register,
    forgotPassword,
    resendConfirmation,
    goToRegister,
    goToLogin,
  ])

  const footer = useMemo(() => {
    switch (stage) {
      case 'login':
        return (
          <div className="auth-card__footer">
            <button
              type="button"
              className="link-button"
              onClick={goToForgot}
              disabled={loginState.isSubmitting}
            >
              ¿Olvidaste tu contraseña?
            </button>
            <p className="auth-card__footnote">
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                className="link-button"
                onClick={goToRegister}
                disabled={loginState.isSubmitting}
              >
                Crear una cuenta
              </button>
            </p>
          </div>
        )
      case 'register':
        return (
          <div className="auth-card__footer">
            <p className="auth-card__footnote">
              ¿Ya tienes cuenta?{' '}
              <button
                type="button"
                className="link-button"
                onClick={() => goToLogin(registerState.email)}
                disabled={registerState.isSubmitting}
              >
                Inicia sesión
              </button>
            </p>
          </div>
        )
      case 'forgot':
        return (
          <div className="auth-card__footer">
            <p className="auth-card__footnote">
              ¿Recordaste tu contraseña?{' '}
              <button
                type="button"
                className="link-button"
                onClick={() => goToLogin()}
                disabled={forgotState.isSubmitting}
              >
                Volver al inicio de sesión
              </button>
            </p>
            <p className="auth-card__footnote">
              ¿Necesitas una cuenta nueva?{' '}
              <button
                type="button"
                className="link-button"
                onClick={goToRegister}
                disabled={forgotState.isSubmitting}
              >
                Regístrate aquí
              </button>
            </p>
          </div>
        )
      case 'register-confirmation':
      default:
        return null
    }
  }, [
    stage,
    goToForgot,
    goToRegister,
    goToLogin,
    loginState.isSubmitting,
    registerState,
    forgotState.isSubmitting,
  ])

  return (
    <div className="auth-page">
      <div className="auth-card">
        <header className="auth-card__header">
          <p className="auth-card__eyebrow">Skopos Tracking</p>
          <h1 className="auth-card__title">{headerCopy.title}</h1>
          {headerCopy.subtitle && <p className="auth-card__subtitle">{headerCopy.subtitle}</p>}
        </header>

        <div className="auth-card__tenant">
          <TenantSelector tenants={tenants} value={tenantId} onChange={setTenantId} />
          <p className="auth-card__tenant-note">
            Trabajando en <strong>{tenantName}</strong>
          </p>
        </div>

        <div className="auth-card__body">{body}</div>
        {footer}
      </div>
    </div>
  )
}

export default App
