import { useCallback, useEffect, useMemo, useState } from 'react'
import { TENANTS, TRACKING_HOST } from '../constants/tenants.js'
import { safeParseError } from '../utils/safeParseError.js'

export type ApiMessage = {
  type: 'success' | 'error'
  text: string
}

type Stage = 'login' | 'register' | 'register-confirmation' | 'forgot'

type LoginState = {
  email: string
  password: string
  isSubmitting: boolean
  message: ApiMessage | null
}

type RegisterState = {
  email: string
  password: string
  confirmPassword: string
  isSubmitting: boolean
  message: ApiMessage | null
}

type ForgotState = {
  email: string
  isSubmitting: boolean
  message: ApiMessage | null
}

type ResendFeedback = {
  isSubmitting: boolean
  message: ApiMessage | null
}

type LoginField = 'email' | 'password'
type RegisterField = 'email' | 'password' | 'confirmPassword'

const createInitialLoginState = (): LoginState => ({
  email: '',
  password: '',
  isSubmitting: false,
  message: null,
})

const createInitialRegisterState = (): RegisterState => ({
  email: '',
  password: '',
  confirmPassword: '',
  isSubmitting: false,
  message: null,
})

const createInitialForgotState = (): ForgotState => ({
  email: '',
  isSubmitting: false,
  message: null,
})

const createInitialResendFeedback = (): ResendFeedback => ({
  isSubmitting: false,
  message: null,
})

export function useTenantAuth() {
  const [tenantId, setTenantId] = useState(TENANTS[0].id)
  const [stage, setStage] = useState<Stage>('login')
  const [lastRegisteredEmail, setLastRegisteredEmail] = useState('')
  const [loginState, setLoginState] = useState<LoginState>(createInitialLoginState)
  const [registerState, setRegisterState] = useState<RegisterState>(createInitialRegisterState)
  const [forgotState, setForgotState] = useState<ForgotState>(createInitialForgotState)
  const [resendFeedback, setResendFeedback] =
    useState<ResendFeedback>(createInitialResendFeedback)

  const selectedTenant = useMemo(
    () => TENANTS.find((tenant) => tenant.id === tenantId) ?? TENANTS[0],
    [tenantId],
  )

  useEffect(() => {
    setStage('login')
    setLastRegisteredEmail('')
    setLoginState(createInitialLoginState())
    setRegisterState(createInitialRegisterState())
    setForgotState(createInitialForgotState())
    setResendFeedback(createInitialResendFeedback())
  }, [tenantId])

  const updateLoginField = useCallback((field: LoginField, value: string) => {
    setLoginState((prev) => ({
      ...prev,
      [field]: value,
      message: null,
    }))
  }, [])

  const updateRegisterField = useCallback((field: RegisterField, value: string) => {
    setRegisterState((prev) => ({
      ...prev,
      [field]: value,
      message: null,
    }))
  }, [])

  const updateForgotEmail = useCallback((value: string) => {
    setForgotState((prev) => ({
      ...prev,
      email: value,
      message: null,
    }))
  }, [])

  const goToLogin = useCallback(
    (email?: string) => {
      setStage('login')
      setLoginState({
        ...createInitialLoginState(),
        email: email ?? lastRegisteredEmail ?? '',
      })
      setRegisterState(createInitialRegisterState())
      setForgotState(createInitialForgotState())
      setResendFeedback(createInitialResendFeedback())
    },
    [lastRegisteredEmail],
  )

  const goToRegister = useCallback(() => {
    setStage('register')
    setRegisterState({
      ...createInitialRegisterState(),
      email: loginState.email || lastRegisteredEmail || '',
    })
    setLoginState((prev) => ({ ...prev, isSubmitting: false, message: null }))
  }, [lastRegisteredEmail, loginState.email])

  const goToForgot = useCallback(() => {
    setStage('forgot')
    setForgotState({
      ...createInitialForgotState(),
      email: loginState.email || '',
    })
    setLoginState((prev) => ({ ...prev, isSubmitting: false, message: null }))
  }, [loginState.email])

  const login = useCallback(async () => {
    const { email, password } = loginState

    if (!email || !password) {
      setLoginState((prev) => ({
        ...prev,
        message: { type: 'error', text: 'Ingresa tu correo y contraseña.' },
      }))
      return
    }

    setLoginState((prev) => ({ ...prev, isSubmitting: true, message: null }))

    try {
      const response = await fetch(`${TRACKING_HOST}/api/account/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant.identifier,
        },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const errorText = await safeParseError(response)
        setLoginState((prev) => ({
          ...prev,
          isSubmitting: false,
          message: {
            type: 'error',
            text: errorText || 'Credenciales inválidas.',
          },
        }))
        return
      }

      setLoginState({
        ...createInitialLoginState(),
        email,
        message: {
          type: 'success',
          text: 'Inicio de sesión exitoso. Redirigiendo...',
        },
      })
    } catch (error) {
      setLoginState((prev) => ({
        ...prev,
        isSubmitting: false,
        message: {
          type: 'error',
          text: error instanceof Error ? error.message : 'Error inesperado.',
        },
      }))
    }
  }, [loginState, selectedTenant.identifier])

  const register = useCallback(async () => {
    const { email, password, confirmPassword } = registerState

    if (!email || !password || !confirmPassword) {
      setRegisterState((prev) => ({
        ...prev,
        message: { type: 'error', text: 'Completa todos los campos.' },
      }))
      return
    }

    if (password !== confirmPassword) {
      setRegisterState((prev) => ({
        ...prev,
        message: { type: 'error', text: 'Las contraseñas no coinciden.' },
      }))
      return
    }

    setRegisterState((prev) => ({ ...prev, isSubmitting: true, message: null }))

    try {
      const response = await fetch(`${TRACKING_HOST}/api/account/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant.identifier,
        },
        body: JSON.stringify({ email, password, confirmPassword }),
      })

      if (!response.ok) {
        const errorText = await safeParseError(response)
        setRegisterState((prev) => ({
          ...prev,
          isSubmitting: false,
          message: {
            type: 'error',
            text: errorText || 'No se pudo completar el registro.',
          },
        }))
        return
      }

      setRegisterState(createInitialRegisterState())
      setLoginState((prev) => ({ ...prev, email }))
      setLastRegisteredEmail(email)
      setStage('register-confirmation')
      setResendFeedback(createInitialResendFeedback())
    } catch (error) {
      setRegisterState((prev) => ({
        ...prev,
        isSubmitting: false,
        message: {
          type: 'error',
          text: error instanceof Error ? error.message : 'Error inesperado.',
        },
      }))
    }
  }, [registerState, selectedTenant.identifier])

  const forgotPassword = useCallback(async () => {
    const { email } = forgotState

    if (!email) {
      setForgotState((prev) => ({
        ...prev,
        message: {
          type: 'error',
          text: 'Ingresa el correo asociado a tu cuenta.',
        },
      }))
      return
    }

    setForgotState((prev) => ({ ...prev, isSubmitting: true, message: null }))

    try {
      const response = await fetch(`${TRACKING_HOST}/api/account/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant.identifier,
        },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        const errorText = await safeParseError(response)
        setForgotState((prev) => ({
          ...prev,
          isSubmitting: false,
          message: {
            type: 'error',
            text: errorText || 'No se pudo enviar el correo de recuperación.',
          },
        }))
        return
      }

      setForgotState({
        ...createInitialForgotState(),
        email,
        message: {
          type: 'success',
          text: 'Si el correo existe, recibirás instrucciones en unos minutos.',
        },
      })
    } catch (error) {
      setForgotState((prev) => ({
        ...prev,
        isSubmitting: false,
        message: {
          type: 'error',
          text: error instanceof Error ? error.message : 'Error inesperado.',
        },
      }))
    }
  }, [forgotState, selectedTenant.identifier])

  const resendConfirmation = useCallback(async () => {
    if (!lastRegisteredEmail) {
      setResendFeedback({
        isSubmitting: false,
        message: {
          type: 'error',
          text: 'No hay un correo registrado para reenviar el enlace.',
        },
      })
      return
    }

    setResendFeedback({ isSubmitting: true, message: null })

    try {
      const response = await fetch(`${TRACKING_HOST}/api/account/resend-confirmation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Tenant-Id': selectedTenant.identifier,
        },
        body: JSON.stringify({ email: lastRegisteredEmail }),
      })

      if (!response.ok) {
        const errorText = await safeParseError(response)
        setResendFeedback({
          isSubmitting: false,
          message: {
            type: 'error',
            text: errorText || 'No se pudo reenviar el enlace.',
          },
        })
        return
      }

      setResendFeedback({
        isSubmitting: false,
        message: {
          type: 'success',
          text: 'Acabamos de reenviar el enlace de confirmación.',
        },
      })
    } catch (error) {
      setResendFeedback({
        isSubmitting: false,
        message: {
          type: 'error',
          text: error instanceof Error ? error.message : 'Error inesperado.',
        },
      })
    }
  }, [lastRegisteredEmail, selectedTenant.identifier])

  return {
    tenants: TENANTS,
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
  }
}
