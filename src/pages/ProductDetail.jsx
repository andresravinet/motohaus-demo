import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'

function StarIcon({ filled = true }) {
  return (
    <svg className={`w-5 h-5 ${filled ? 'text-orange-500' : 'text-gray-700'} fill-current`} viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === Number(id))
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Product Not Found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    )
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)
  const savings = product.originalPrice ? (product.originalPrice - product.price).toFixed(2) : null

  function handleAddToCart() {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-600 uppercase tracking-widest mb-10">
        <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-orange-500 transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-gray-400">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Image */}
        <div className="relative card overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 tag text-sm px-3 py-1">{product.badge}</span>
          )}
          {savings && (
            <div className="absolute bottom-4 right-4 bg-[#0a0a0a]/90 border border-orange-500/30 px-3 py-2 text-center">
              <p className="text-orange-500 font-black text-lg">${savings} OFF</p>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-4 leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} filled={i < Math.round(product.rating)} />
              ))}
            </div>
            <span className="text-orange-500 font-bold text-sm">{product.rating}</span>
            <span className="text-gray-600 text-sm">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 mb-6 pb-6 border-b border-[#1f1f1f]">
            <span className="text-4xl font-black text-white">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="text-gray-600 line-through text-xl mb-1">${product.originalPrice.toFixed(2)}</span>
                <span className="text-orange-500 font-bold text-sm mb-1">Save ${savings}</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-400 leading-relaxed text-sm mb-6">
            {product.description}
          </p>

          {/* Specs */}
          {product.specs && (
            <div className="mb-6">
              <h3 className="text-white font-bold text-xs uppercase tracking-widest mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm text-gray-400">
                    <span className="text-orange-500 mt-0.5 flex-shrink-0">✓</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4 mb-4 mt-auto">
            <div className="flex items-center border border-[#2a2a2a]">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1a1a1a] transition-colors text-lg"
              >
                −
              </button>
              <span className="w-12 text-center text-white font-bold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-11 h-11 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#1a1a1a] transition-colors text-lg"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className={`flex-1 h-11 font-bold uppercase tracking-widest text-sm transition-all duration-300 ${
                added
                  ? 'bg-green-600 text-white'
                  : 'bg-orange-500 hover:bg-orange-400 text-white active:scale-95'
              }`}
            >
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          <button className="btn-outline w-full mb-6">
            Buy Now
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1f1f1f]">
            {[
              { icon: '🚚', text: 'Free shipping over $99' },
              { icon: '🔄', text: '30-day returns' },
              { icon: '🔒', text: 'Secure checkout' },
            ].map(({ icon, text }) => (
              <div key={text} className="text-center">
                <div className="text-xl mb-1">{icon}</div>
                <p className="text-gray-600 text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-[#1f1f1f] pt-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">More Like This</p>
              <h2 className="section-title text-2xl">Related Products</h2>
            </div>
            <Link to="/shop" className="text-orange-500 hover:text-orange-400 text-sm font-bold uppercase tracking-widest transition-colors hidden md:block">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/shop/${p.id}`}
                className="card group hover:border-orange-500/30 transition-colors duration-300 block"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {p.badge && <span className="absolute top-3 left-3 tag">{p.badge}</span>}
                </div>
                <div className="p-4">
                  <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-1">{p.category}</p>
                  <h3 className="text-white font-bold text-sm leading-tight mb-2 group-hover:text-orange-400 transition-colors">{p.name}</h3>
                  <span className="text-white font-black">${p.price.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
