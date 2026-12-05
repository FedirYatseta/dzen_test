import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n/LocaleProvider.jsx'
import ProductThumbnail from './ProductThumbnail.jsx'

const DeleteOrderDialog = ({ products, onCancel, onConfirm }) => {
  const { t } = useI18n()
  const cancelRef = useRef(null)

  useEffect(() => {
    cancelRef.current?.focus()

    const onKeyDown = (event) => {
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
          ×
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
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 9v8M12 9v8M16 9v8M5 6h14M9 6V4h6v2M7 6l1 15h8l1-15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t('orders.remove')}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default DeleteOrderDialog
