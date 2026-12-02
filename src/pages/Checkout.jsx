import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import Field from '../components/Field.jsx'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
  paymentMethod: 'cod',
  cardNumber: '',
  expiry: '',
  cvv: '',
}

function validate(form) {
  const errors = {}

  if (!/^[A-Za-z ]{2,50}$/.test(form.fullName.trim())) {
    errors.fullName = 'Name must contain 2-50 letters only.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid 10 digit mobile number.'
  }
  if (form.address.trim().length < 10) {
    errors.address = 'Address must be at least 10 characters.'
  }
  if (!/^[A-Za-z ]{2,40}$/.test(form.city.trim())) {
    errors.city = 'Enter a valid city name.'
  }
  if (!/^\d{6}$/.test(form.pincode.trim())) {
    errors.pincode = 'Pincode must be 6 digits.'
  }

  // card details are checked only when the card option is selected
  if (form.paymentMethod === 'card') {
    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) {
      errors.cardNumber = 'Card number must be 16 digits.'
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry.trim())) {
      errors.expiry = 'Use the format MM/YY.'
    }
    if (!/^\d{3}$/.test(form.cvv.trim())) {
      errors.cvv = 'CVV must be 3 digits.'
    }
  }

  return errors
}

function Checkout() {
  const {
    cart, itemCount, totalPrice, deliveryCharge, grandTotal,
    clearCart, setLastOrder,
  } = useCart()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const order = {
      id: 'ORD' + Date.now().toString().slice(-8),
      items: cart,
      itemCount: itemCount,
      subtotal: totalPrice,
      deliveryCharge: deliveryCharge,
      total: grandTotal,
      paymentMethod: form.paymentMethod,
      cardLast4: form.cardNumber.replace(/\s/g, '').slice(-4),
      shipping: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        pincode: form.pincode.trim(),
      },
    }

    setLastOrder(order)
    clearCart()
    navigate('/order-confirmation') // redirect after successful submit
  }

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h2>Nothing to checkout</h2>
        <p>Your cart is empty.</p>
        <Link to="/products" className="btn">Browse Products</Link>
      </div>
    )
  }

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Almost there</p>
        <h1>Checkout</h1>
      </div>

      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h3>Shipping Information</h3>
          <Field label="Full Name" name="fullName" value={form.fullName}
            onChange={handleChange} error={errors.fullName} />
          <Field label="Email" name="email" value={form.email}
            onChange={handleChange} error={errors.email} />
          <Field label="Mobile Number" name="phone" value={form.phone}
            onChange={handleChange} error={errors.phone} />
          <Field label="Address" name="address" value={form.address}
            onChange={handleChange} error={errors.address} />
          <div className="two-cols">
            <Field label="City" name="city" value={form.city}
              onChange={handleChange} error={errors.city} />
            <Field label="Pincode" name="pincode" value={form.pincode}
              onChange={handleChange} error={errors.pincode} />
          </div>

          <h3>Payment Method</h3>
          <label
            className={form.paymentMethod === 'cod' ? 'pay selected' : 'pay'}
          >
            <input type="radio" name="paymentMethod" value="cod"
              checked={form.paymentMethod === 'cod'} onChange={handleChange} />
            Cash on Delivery (COD)
          </label>
          <label
            className={form.paymentMethod === 'card' ? 'pay selected' : 'pay'}
          >
            <input type="radio" name="paymentMethod" value="card"
              checked={form.paymentMethod === 'card'} onChange={handleChange} />
            Credit / Debit Card
          </label>

          {form.paymentMethod === 'card' && (
            <>
              <Field label="Card Number" name="cardNumber" value={form.cardNumber}
                onChange={handleChange} error={errors.cardNumber}
                placeholder="1234 5678 9012 3456" />
              <div className="two-cols">
                <Field label="Expiry (MM/YY)" name="expiry" value={form.expiry}
                  onChange={handleChange} error={errors.expiry} />
                <Field label="CVV" name="cvv" value={form.cvv}
                  onChange={handleChange} error={errors.cvv} type="password" />
              </div>
            </>
          )}

          <button type="submit" className="place-order">Place Order</button>
        </form>

        <aside className="summary">
          <h3>Your order</h3>
          {cart.map((item) => (
            <p key={item.id}>
              <span>{item.name} x {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </p>
          ))}
          <p>
            <span>Delivery</span>
            <span>{deliveryCharge === 0 ? 'Free' : formatPrice(deliveryCharge)}</span>
          </p>
          <p className="total">
            <span>Total</span>
            <span>{formatPrice(grandTotal)}</span>
          </p>
        </aside>
      </div>
    </>
  )
}

export default Checkout
