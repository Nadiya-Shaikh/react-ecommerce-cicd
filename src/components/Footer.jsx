import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p className="footer-note">
            Everyday objects, picked the way you would pick art for a wall.
          </p>
        </div>

        <div>
          <h4>Shop</h4>
          <Link to="/products">All products</Link>
          <Link to="/products?category=Electronics">Electronics</Link>
          <Link to="/products?category=Fashion">Fashion</Link>
          <Link to="/products?category=Home">Home</Link>
        </div>

        <div>
          <h4>Your order</h4>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <span>Cash on delivery available</span>
        </div>
      </div>

      <p className="copyright">cARTit - Web Technology Lab (React Router)</p>
    </footer>
  )
}

export default Footer
