import { useEffect, useState } from 'react'
import { useSessionCount } from '../features/sessions/useSessionCount.js'
import { formatClock } from '../utils/dateTime.js'

const Topbar = () => {
  const [now, setNow] = useState(() => new Date())
  const sessions = useSessionCount()
  const clock = formatClock(now)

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
      <time className="inventory__clock" dateTime={now.toISOString()}>
        <span className="inventory__clock-weekday">{clock.weekday}</span>
        <span className="inventory__clock-main">
          <span>{clock.date}</span>
          <span className="inventory__sessions" aria-label="Активные сессии">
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
    </header>
  )
}

export default Topbar
