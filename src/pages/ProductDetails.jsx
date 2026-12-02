import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getProductById } from '../services/productService.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from '../components/ProductImage.jsx'

function ProductDetails() {
  const { productId } = useParams() // value of :productId from the URL
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    getProductById(productId)
      .then((data) => {
        if (!cancelled) setProduct(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [productId])

  if (loading) return <p className="empty">Loading product...</p>

  if (error) {
    return (
      <div className="empty">
        <h2>Something went wrong</h2>
        <p>{error}. The product with id {productId} does not exist.</p>
        <Link to="/products" className="btn">Back to the shelf</Link>
      </div>
    )
  }

  function handleAdd() {
    addToCart(product, quantity)
    setAdded(true)
  }

  function handleBuyNow() {
    addToCart(product, quantity)
    navigate('/checkout') // programmatic navigation
  }

  return (
    <div className="details">
      <div className="details-media">
        <ProductImage key={product.id} product={product} />
      </div>

      <div className="details-info">
        <nav className="crumbs">
          <Link to="/products">Shop</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`}>
            {product.category}
          </Link>
        </nav>

        <h1>{product.name}</h1>
        <p className="rating">Rated {product.rating} out of 5</p>
        <p className="price-big">{formatPrice(product.price)}</p>
        <p className="desc">{product.description}</p>

        <div className="stepper">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>

        <div className="row">
          <button className="btn" onClick={handleAdd}>Add to Cart</button>
          <button className="btn-outline" onClick={handleBuyNow}>Buy Now</button>
        </div>

        {added && (
          <p className="success">
            Added to your cart. <Link to="/cart">View cart</Link>
          </p>
        )}

        <ul className="perks">
          <li>Free delivery above ₹999</li>
          <li>Cash on delivery available</li>
          <li>7 day returns</li>
        </ul>
      </div>
    </div>
  )
}

export default ProductDetails
