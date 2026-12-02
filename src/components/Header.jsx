import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import Logo from './Logo.jsx'

function Header() {
  const { itemCount } = useCart()

  // NavLink gives us isActive, so the current page link can be highlighted
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  return (
    <header className="site-header">
      <div className="announce">
        Free delivery above ₹999 · Cash on delivery available · 7 day returns
      </div>

      <div className="bar">
        <Link to="/" aria-label="cARTit home">
          <Logo />
        </Link>

        <nav className="nav">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Shop</NavLink>
        </nav>

        <NavLink to="/cart" className="cart-link" aria-label="Cart">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8z" />
            <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <span className="count">{itemCount}</span>
        </NavLink>
      </div>
    </header>
  )
}

export default Header
