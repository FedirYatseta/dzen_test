import { useI18n } from '../contexts/locale'
import { createPortal } from 'react-dom'

const TopLoader = () => {
  const { t } = useI18n()

  return createPortal(
    <div className="inventory__top-loader" role="status">
      <span className="inventory__top-loader-bar" aria-hidden="true" />
      <span className="inventory__visually-hidden">{t('loading')}</span>
    </div>,
    document.body,
  )
}

export default TopLoader
