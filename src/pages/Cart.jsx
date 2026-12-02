import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from '../components/ProductImage.jsx'

function Cart() {
  const {
    cart, itemCount, totalPrice, deliveryCharge, grandTotal,
    updateQuantity, removeFromCart,
  } = useCart()

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h2>Your cart is empty</h2>
        <p>Nothing here yet. The shelf has a few ideas.</p>
        <Link to="/products" className="btn">Browse the shelf</Link>
      </div>
    )
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Your cart</p>
        <h1>{itemCount} {itemCount === 1 ? 'piece' : 'pieces'} so far</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-row" key={item.id}>
              <div className="cart-media">
                <ProductImage product={item} />
              </div>

              <div className="cart-info">
                <Link to={`/products/${item.id}`}><h3>{item.name}</h3></Link>
                <p className="muted">{item.category}</p>
                <p className="price">{formatPrice(item.price)}</p>
              </div>

              <div className="stepper">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  +
                </button>
              </div>

              <p className="line-total">{formatPrice(item.price * item.quantity)}</p>

              <button className="remove" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h3>Order summary</h3>
          <p><span>Items</span><span>{itemCount}</span></p>
          <p><span>Subtotal</span><span>{formatPrice(totalPrice)}</span></p>
          <p>
            <span>Delivery</span>
            <span>{deliveryCharge === 0 ? 'Free' : formatPrice(deliveryCharge)}</span>
          </p>
          <p className="total">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </p>
          <Link to="/checkout" className="btn block">Proceed to Checkout</Link>
        </aside>
      </div>
    </>
  )
}

export default Cart
