export function validate(product) {
  const errors = {}
  for (const field of ['name', 'description']) {
    if (typeof product[field] !== 'string' || !product[field].trim())
      errors[field] = 'Vui lòng nhập văn bản.'
  }
  if (!Number.isFinite(product.price) || product.price <= 0)
    errors.price = 'Giá phải là số lớn hơn 0.'
  try {
    if (typeof product.image !== 'string' || !/^https?:\/\//i.test(product.image.trim())
        || !new URL(product.image).hostname) throw new Error()
  } catch {
    errors.image = 'Nhập đường dẫn ảnh HTTP hoặc HTTPS hợp lệ.'
  }
  return errors
}
