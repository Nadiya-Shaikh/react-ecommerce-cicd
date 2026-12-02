import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductImage from '../components/ProductImage.jsx'

const rooms = [
  { name: 'Electronics', productId: 1, line: 'Sound, time and light' },
  { name: 'Fashion', productId: 4, line: 'Pieces to wear and carry' },
  { name: 'Home', productId: 9, line: 'Small things for shelves' },
]

function Home() {
  const find = (id) => products.find((p) => p.id === id)
  const newIn = products.filter((p) => p.isNew)
  const loved = products.filter((p) => p.featured)

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">New on the shelf</p>
          <h1>
            Pieces you will want to look at <em>twice.</em>
          </h1>
          <p className="lead">
            A small shelf of everyday objects - lamps, mugs, bags and sound -
            chosen for how they sit in a room.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn">Browse the shelf</Link>
            <Link to="/products?category=Home" className="text-link">
              Shop for home &rarr;
            </Link>
          </div>
        </div>

        <div className="hero-art">
          <div className="arch">
            <ProductImage product={find(8)} />
          </div>
          <div className="orb">
            <ProductImage product={find(9)} />
          </div>
          <div className="tile">
            <ProductImage product={find(7)} />
          </div>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Shop by category</h2>
        </div>
        <div className="rooms">
          {rooms.map((r) => (
            <Link key={r.name} to={`/products?category=${r.name}`} className="room">
              <div className="room-media">
                <ProductImage product={find(r.productId)} />
              </div>
              <div className="room-text">
                <h3>{r.name}</h3>
                <p>{r.line}</p>
              </div>
              <span className="room-arrow">&rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>New this week</h2>
          <Link to="/products" className="text-link">View all &rarr;</Link>
        </div>
        <div className="grid">
          {newIn.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="promises">
        <div>
          <span>01</span>
          <h3>Free delivery</h3>
          <p>On every order above ₹999.</p>
        </div>
        <div>
          <span>02</span>
          <h3>Pay when it arrives</h3>
          <p>Cash on delivery is available on all orders.</p>
        </div>
        <div>
          <span>03</span>
          <h3>Seven days to decide</h3>
          <p>Not right for your space? Send it back.</p>
        </div>
      </section>

      <section className="block">
        <div className="block-head">
          <h2>Most loved</h2>
        </div>
        <div className="grid">
          {loved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
