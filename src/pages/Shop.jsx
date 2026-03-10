import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products, categories } from '../data/products'

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5 text-orange-500 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 1000])

  let filtered = products.filter((p) => {
    if (activeCategory !== 'All' && p.category !== activeCategory) return false
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false
    return true
  })

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  else if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">All Products</p>
        <h1 className="section-title">Shop</h1>
        <p className="text-gray-500 mt-2 text-sm">{filtered.length} products found</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="card p-6 space-y-8 sticky top-24">
            {/* Categories */}
            <div>
              <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">
                Category
              </h3>
              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-3 py-2 text-sm font-medium transition-all duration-200 ${
                        activeCategory === cat
                          ? 'bg-orange-500 text-white'
                          : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
                      }`}
                    >
                      {cat}
                      <span className="float-right text-xs opacity-60">
                        {cat === 'All'
                          ? products.length
                          : products.filter((p) => p.category === cat).length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">
                Price Range
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Under $100', min: 0, max: 100 },
                  { label: '$100 – $250', min: 100, max: 250 },
                  { label: '$250 – $500', min: 250, max: 500 },
                  { label: '$500+', min: 500, max: 1000 },
                  { label: 'All Prices', min: 0, max: 1000 },
                ].map(({ label, min, max }) => (
                  <button
                    key={label}
                    onClick={() => setPriceRange([min, max])}
                    className={`w-full text-left px-3 py-2 text-sm transition-all duration-200 ${
                      priceRange[0] === min && priceRange[1] === max
                        ? 'text-orange-500 font-bold'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {priceRange[0] === min && priceRange[1] === max && (
                      <span className="mr-2 text-orange-500">▶</span>
                    )}
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* On Sale filter */}
            <div>
              <h3 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">
                Deals
              </h3>
              <button
                onClick={() => setActiveCategory('All')}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <span className="w-4 h-4 border border-[#2a2a2a] flex items-center justify-center bg-[#1a1a1a]">
                  <span className="w-2 h-2 bg-orange-500 hidden" />
                </span>
                On Sale
              </button>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#1f1f1f]">
            <p className="text-gray-600 text-sm">
              Showing <span className="text-white font-bold">{filtered.length}</span> results
            </p>
            <div className="flex items-center gap-3">
              <span className="text-gray-600 text-xs uppercase tracking-widest hidden sm:block">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#111111] border border-[#2a2a2a] text-white text-sm px-3 py-2 focus:outline-none focus:border-orange-500 cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products match your filters.</p>
              <button
                onClick={() => { setActiveCategory('All'); setPriceRange([0, 1000]) }}
                className="mt-4 text-orange-500 hover:text-orange-400 text-sm font-bold uppercase tracking-widest"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  to={`/shop/${product.id}`}
                  className="card group hover:border-orange-500/30 transition-colors duration-300 block"
                >
                  <div className="relative overflow-hidden bg-[#0f0f0f] aspect-square">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 tag">{product.badge}</span>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-orange-500 text-white text-xs font-bold uppercase tracking-widest px-4 py-2">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-white font-bold text-sm leading-tight mb-2 group-hover:text-orange-400 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-0.5 mb-2">
                      {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                      <span className="text-gray-500 text-xs ml-1">({product.reviews})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-black">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-gray-600 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
