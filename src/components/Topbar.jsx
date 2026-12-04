import { useEffect, useState } from 'react'
import { formatDateTime } from '../utils/dateTime.js'

const Topbar = () => {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  return (
    <header className="inventory__topbar">
      <time className="inventory__clock" dateTime={now.toISOString()}>
        {formatDateTime(now)}
      </time>
    </header>
  )
}

export default Topbar
