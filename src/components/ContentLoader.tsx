import { useI18n } from '../contexts/locale'

const ContentLoader = () => {
  const { t } = useI18n()

  return (
    <div className="inventory__content-loader">
      <p className="inventory__loading" aria-hidden="true">
        <span className="inventory__loading-spinner" />
        {t('loading')}
      </p>
    </div>
  )
}

export default ContentLoader
