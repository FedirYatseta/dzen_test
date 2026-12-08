import { Trash2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../../contexts/locale'
import type { Product } from '../../types/catalog.ts'
import ProductThumbnail from '../../components/ProductThumbnail.tsx'

const DeleteOrderDialog = ({
  products,
  onCancel,
  onConfirm,
}: {
  products: Product[]
  onCancel: () => void
  onConfirm: () => void
}) => {
  const { t } = useI18n()
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    cancelRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onCancel])

  return createPortal(
    <div className="inventory__modal" onClick={onCancel}>
      <div
        className="inventory__modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-order-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="inventory__modal-close"
          type="button"
          aria-label={t('orders.closeDialog')}
          onClick={onCancel}
        >
          <X aria-hidden="true" />
        </button>
        <h2 id="delete-order-title">
          {t('orders.confirm')}
        </h2>
        <div className="inventory__modal-products">
          {products.map((product) => (
            <article className="inventory__modal-product" key={product.id}>
              <span
                className={`inventory__status-dot ${
                  product.isNew
                    ? 'inventory__status-dot--free'
                    : 'inventory__status-dot--repair'
                }`}
              />
              <ProductThumbnail />
              <div className="inventory__modal-product-info">
                <b>{product.title}</b>
                <small>{`SN-${product.serialNumber}`}</small>
              </div>
            </article>
          ))}
        </div>
        <div className="inventory__modal-actions">
          <button
            className="inventory__modal-button"
            type="button"
            onClick={onCancel}
            ref={cancelRef}
          >
            {t('orders.cancel')}
          </button>
          <button
            className="inventory__modal-button inventory__modal-button--danger"
            type="button"
            onClick={onConfirm}
          >
            <Trash2 aria-hidden="true" />
            {t('orders.remove')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default DeleteOrderDialog
