import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from './ProductImage.jsx'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/products/${product.id}`}>
          <ProductImage product={product} />
        </Link>

        {product.isNew && <span className="chip">New</span>}

        <button
          className={added ? 'quick-add done' : 'quick-add'}
          aria-label="Add to Cart"
          title="Add to cart"
          onClick={handleAdd}
        >
          {added ? '✓' : '+'}
        </button>
      </div>

      <div className="card-body">
        <p className="card-cat">{product.category}</p>
        <h3>
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="card-price">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}

export default ProductCard
