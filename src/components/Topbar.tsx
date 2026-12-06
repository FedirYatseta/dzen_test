import { Clock, LogOut, Shield } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/auth'
import { useSessionCount } from '../features/sessions/useSessionCount.ts'
import { useI18n } from '../contexts/locale'
import type { Locale } from '../i18n/localeStorage.ts'

import { formatClock } from '../utils/dateTime.ts'

const locales: { id: Locale, label: string }[] = [
  { id: 'ru', label: 'RU' },
  { id: 'uk', label: 'UA' },
  { id: 'en', label: 'EN' },
]

const Topbar = () => {
  const { locale, setLocale, t } = useI18n()
  const { token, logout } = useAuth()
  const [now, setNow] = useState(() => new Date())
  const sessions = useSessionCount(token)
  const clock = formatClock(now, locale)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  return (
    <header className="inventory__topbar">
      <div className="inventory__brand">
        <Shield className="inventory__brand-mark" aria-hidden="true" />
        <span>INVENTORY</span>
      </div>
      <div className="inventory__topbar-end">
        <button className="inventory__logout" type="button" onClick={logout}>
          <LogOut aria-hidden="true" />
          {t('auth.logout')}
        </button>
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
        <time className="inventory__clock" dateTime={now.toISOString()}>
        <span className="inventory__clock-weekday">{clock.weekday}</span>
        <span className="inventory__clock-main">
          <span>{clock.date}</span>
          <span className="inventory__sessions" aria-label={t('sessions.label')}>
            {sessions}
          </span>
          <span className="inventory__clock-time">
            <Clock aria-hidden="true" />
            {clock.time}
          </span>
        </span>
        </time>
      </div>
    </header>
  )
}

export default Topbar
