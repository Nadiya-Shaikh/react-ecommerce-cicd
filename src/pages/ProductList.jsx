import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { formatPrice } from '../utils/format.js'

function ProductList() {
  // the selected category lives in the URL, e.g. /products?category=Fashion
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'All'

  const [maxPrice, setMaxPrice] = useState(4000)
  const [sort, setSort] = useState('default')

  function selectCategory(name) {
    if (name === 'All') setSearchParams({})
    else setSearchParams({ category: name })
  }

  const filtered = products.filter((p) => {
    const categoryMatch = category === 'All' || p.category === category
    return categoryMatch && p.price <= maxPrice
  })

  const visible = [...filtered]
  if (sort === 'low') visible.sort((a, b) => a.price - b.price)
  if (sort === 'high') visible.sort((a, b) => b.price - a.price)
  if (sort === 'name') visible.sort((a, b) => a.name.localeCompare(b.name))

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">The shelf</p>
        <h1>{category === 'All' ? 'Everything we have' : category}</h1>
        <p className="result-count">{visible.length} pieces</p>
      </div>

      <div className="toolbar">
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? 'chip-btn active' : 'chip-btn'}
              onClick={() => selectCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="controls">
          <label htmlFor="price">Up to {formatPrice(maxPrice)}</label>
          <input
            id="price"
            type="range"
            min="500"
            max="4000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty">Nothing matches these filters. Try a higher price.</p>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  )
}

export default ProductList
