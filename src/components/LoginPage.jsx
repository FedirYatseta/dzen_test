import { useState } from 'react'
import { Shield } from 'lucide-react'
import { useAuth } from '../../contexts/auth'
import { useI18n } from '../../contexts/locale'

const locales = [
  { id: 'ru', label: 'RU' },
  { id: 'uk', label: 'UA' },
  { id: 'en', label: 'EN' },
]

const LoginPage = () => {
  const { login } = useAuth()
  const { locale, setLocale, t } = useI18n()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!username.trim() || !password) {
      setError(t('auth.required'))
      return
    }

    setError('')
    setPending(true)
    try {
      await login(username.trim(), password)
    } catch {
      setError(t('auth.error'))
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="inventory__login">
      <form className="inventory__login-card" onSubmit={onSubmit}>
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
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </label>
        <label className="inventory__login-field">
          {t('auth.password')}
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && (
          <p className="inventory__login-error" role="alert">{error}</p>
        )}
        <button className="inventory__login-submit" type="submit" disabled={pending}>
          {t('auth.submit')}
        </button>
      </form>
    </main>
  )
}

export default LoginPage
