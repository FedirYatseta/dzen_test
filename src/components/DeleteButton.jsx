const DeleteButton = ({ label, onClick }) => (
  <button className="inventory__delete" type="button" aria-label={label} onClick={onClick}>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 9v8M12 9v8M16 9v8M5 6h14M9 6V4h6v2M7 6l1 15h8l1-15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
)

export default DeleteButton
