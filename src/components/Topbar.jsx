import { useEffect, useState } from 'react'
import { useSessionCount } from '../features/sessions/useSessionCount.js'
import { useI18n } from '../i18n/LocaleProvider.jsx'
import { formatClock } from '../utils/dateTime.js'

const locales = [
  { id: 'ru', label: 'RU' },
  { id: 'uk', label: 'UA' },
  { id: 'en', label: 'EN' },
]

const Topbar = () => {
  const { locale, setLocale, t } = useI18n()
  const [now, setNow] = useState(() => new Date())
  const sessions = useSessionCount()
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
        <svg className="inventory__brand-mark" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 1.5 20 4.4v6.8c0 5.2-3.3 8.8-8 10.3-4.7-1.5-8-5.1-8-10.3V4.4L12 1.5Z" />
          <path fill="#fff" d="M8.2 11.2h7.6v1.6H8.2zm1.1-2.8h5.4v1.6H9.3z" />
        </svg>
        <span>INVENTORY</span>
      </div>
      <div className="inventory__topbar-end">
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
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 8v4.5l3 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {clock.time}
          </span>
        </span>
        </time>
      </div>
    </header>
  )
}

export default Topbar
