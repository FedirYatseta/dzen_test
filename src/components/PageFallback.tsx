import { useI18n } from '../contexts/locale'

const PageFallback = () => {
  const { t } = useI18n()

  return (
    <main className="inventory__main inventory__main--loading col" aria-busy="true">
      <p className="inventory__loading" role="status">
        <span className="inventory__loading-spinner" aria-hidden="true" />
        {t('loading')}
      </p>
    </main>
  )
}

export default PageFallback
