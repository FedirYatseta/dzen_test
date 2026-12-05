import { useI18n } from '../i18n/LocaleProvider.jsx'
import { typeLabel } from '../i18n/messages.js'

const ProductFilters = ({ types, selectedType, onTypeChange }) => {
  const { locale, t } = useI18n()

  return (
    <div className="inventory__filters">
      <label className="inventory__filter">
        <span className="inventory__filter-label">{`${t('products.type')}:`}</span>
        <select
          className="inventory__filter-select form-select"
          value={selectedType}
          onChange={(event) => onTypeChange(event.target.value)}
          aria-label={t('products.type')}
        >
          <option value="">{t('products.all')}</option>
          {types.map((type) => (
            <option key={type} value={type}>{typeLabel(locale, type)}</option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default ProductFilters
