const ProductFilters = ({ types, selectedType, onTypeChange }) => (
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
  </div>
)

export default ProductFilters
