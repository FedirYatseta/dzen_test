const PRODUCT_TYPE_KEY = 'inventory.productType'

export const readProductType = () => {
  try {
    return localStorage.getItem(PRODUCT_TYPE_KEY) ?? ''
  } catch {
    return ''
  }
}

export const writeProductType = (type: string) => {
  try {
    if (type) localStorage.setItem(PRODUCT_TYPE_KEY, type)
    else localStorage.removeItem(PRODUCT_TYPE_KEY)
  } catch {
    // Storage is unavailable in some private browser modes.
  }
}
