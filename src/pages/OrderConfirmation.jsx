import { Link, Navigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

function OrderConfirmation() {
  const { lastOrder } = useCart()

  // if someone opens this URL without placing an order, send them home
  if (!lastOrder) return <Navigate to="/" replace />

  const isCod = lastOrder.paymentMethod === 'cod'
  const { shipping } = lastOrder

  return (
    <div className="confirmation">
      <div className="tick">✓</div>
      <h1>Thank you, {shipping.fullName}</h1>
      <p className="success">Your order has been placed successfully.</p>
      <p>Order ID: <strong>{lastOrder.id}</strong></p>

      <div className="summary wide">
        <h3>Order Summary</h3>
        {lastOrder.items.map((item) => (
          <p key={item.id}>
            <span>{item.name} x {item.quantity}</span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </p>
        ))}
        <p><span>Subtotal</span><span>{formatPrice(lastOrder.subtotal)}</span></p>
        <p>
          <span>Delivery</span>
          <span>
            {lastOrder.deliveryCharge === 0
              ? 'Free'
              : formatPrice(lastOrder.deliveryCharge)}
          </span>
        </p>
        <p className="total">
          <span>{isCod ? 'Amount to pay on delivery' : 'Total amount paid'}</span>
          <span>{formatPrice(lastOrder.total)}</span>
        </p>
      </div>

      <div className="summary wide">
        <h3>Shipping Information</h3>
        <p>{shipping.fullName}</p>
        <p>{shipping.address}, {shipping.city} - {shipping.pincode}</p>
        <p>{shipping.email} | {shipping.phone}</p>
        <p>
          Payment: {isCod ? 'Cash on Delivery' : 'Card ending ' + lastOrder.cardLast4}
        </p>
      </div>

      <Link to="/products" className="btn">Continue Shopping</Link>
    </div>
  )
}

export default OrderConfirmation
