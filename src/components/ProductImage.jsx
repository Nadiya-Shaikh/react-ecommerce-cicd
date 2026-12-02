import { useState } from 'react'

// Shows the product photo. If the photo file is missing or fails to load,
// it switches to the fallback drawing so the card never looks broken.
function ProductImage({ product, className }) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      className={className}
      src={failed ? product.fallbackImage : product.image}
      alt={product.name}
      onError={() => setFailed(true)}
    />
  )
}

export default ProductImage
