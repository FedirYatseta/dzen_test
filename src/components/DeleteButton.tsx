import { Trash2 } from 'lucide-react'

const DeleteButton = ({ label, onClick }: { label: string, onClick?: () => void }) => (
  <button className="inventory__delete" type="button" aria-label={label} onClick={onClick}>
    <Trash2 aria-hidden="true" />
  </button>
)

export default DeleteButton
