import { Eye, EyeOff, Shield } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../../contexts/auth'
import { useI18n } from '../../contexts/locale'
import type { Locale } from '../../i18n/localeStorage.ts'
import { isEmail } from '../../utils/email.ts'

type LoginForm = {
  username: string
  password: string
}

const locales: { id: Locale, label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'uk', label: 'UA' },
  { id: 'en', label: 'EN' },
]

const LoginPage = () => {
  const { login } = useAuth()
  const { locale, setLocale, t } = useI18n()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    defaultValues: { username: '', password: '' },
  })

  const required = (value: string) => value.trim().length > 0 || t('auth.required')
  const email = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return t('auth.required')
    return isEmail(trimmed) || t('auth.email')
  }

  const onSubmit = async ({ username, password }: LoginForm) => {
    clearErrors('root')
    try {
      await login(username.trim(), password)
    } catch {
      setError('root', { message: t('auth.error') })
    }
  }

  const message = errors.root?.message || errors.username?.message || errors.password?.message

  return (
    <main className="inventory__login">
      <form className="inventory__login-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="inventory__login-heading">
          <div className="inventory__brand">
            <Shield className="inventory__brand-mark" aria-hidden="true" />
            <span>INVENTORY</span>
          </div>
          <div className="inventory__locale" role="group" aria-label={t('locale.label')}>
            {locales.map(({ id, label }) => (
              <button
                className={`inventory__locale-button${
                  locale === id ? ' inventory__locale-button--active' : ''
                }`}
                type="button"
                aria-pressed={locale === id}
                onClick={() => setLocale(id)}
                key={id}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <h1>{t('auth.title')}</h1>
        <p className="inventory__login-hint">{t('auth.hint')}</p>
        <label className="inventory__login-field">
          {t('auth.username')}
          <input
            type="email"
            autoComplete="email"
            aria-invalid={errors.username ? 'true' : 'false'}
            {...register('username', { validate: email })}
          />
        </label>
        <label className="inventory__login-field">
          {t('auth.password')}
          <span className="inventory__login-password">
            <input
              type={passwordVisible ? 'text' : 'password'}
              autoComplete="current-password"
              aria-invalid={errors.password ? 'true' : 'false'}
              {...register('password', { validate: required })}
            />
            <button
              className="inventory__login-password-toggle"
              type="button"
              aria-pressed={passwordVisible}
              aria-label={t(passwordVisible ? 'auth.hidePassword' : 'auth.showPassword')}
              onClick={() => setPasswordVisible((visible) => !visible)}
            >
              {passwordVisible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </button>
          </span>
        </label>
        {message && (
          <p className="inventory__login-error" role="alert">{message}</p>
        )}
        <button className="inventory__login-submit" type="submit" disabled={isSubmitting}>
          {t('auth.submit')}
        </button>
      </form>
    </main>
  )
}

export default LoginPage
