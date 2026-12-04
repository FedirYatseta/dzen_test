const ProductFilters = ({
  types,
  specifications,
  selectedType,
  selectedSpecification,
  onTypeChange,
  onSpecificationChange,
}) => (
  <div className="inventory__filters">
    <label className="inventory__filter">
      <span className="inventory__filter-label">Тип:</span>
      <select
        className="inventory__filter-select form-select"
        value={selectedType}
        onChange={(event) => onTypeChange(event.target.value)}
        aria-label="Тип"
      >
        <option value="">Все</option>
        {types.map((type) => (
          <option key={type} value={type}>{type}</option>
        ))}
      </select>
    </label>
    <label className="inventory__filter">
      <span className="inventory__filter-label">Спецификация:</span>
      <select
        className="inventory__filter-select form-select"
        value={selectedSpecification}
        onChange={(event) => onSpecificationChange(event.target.value)}
        aria-label="Спецификация"
      >
        <option value="">Все</option>
        {specifications.map((specification) => (
          <option key={specification} value={specification}>{specification}</option>
        ))}
      </select>
    </label>
  </div>
)

export default ProductFilters
