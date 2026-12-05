import { Trash2 } from 'lucide-react'

const DeleteButton = ({ label, onClick }) => (
  <button className="inventory__delete" type="button" aria-label={label} onClick={onClick}>
    <Trash2 aria-hidden="true" />
  </button>
)

export default DeleteButton
