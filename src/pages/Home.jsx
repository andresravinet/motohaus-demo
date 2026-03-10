import { Link } from 'react-router-dom'
import { products } from '../data/products'

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-orange-500 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function ProductCard({ product }) {
  return (
    <Link to={`/shop/${product.id}`} className="card group block hover:border-orange-500/30 transition-colors duration-300">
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
      </div>
      <div className="p-4">
        <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="text-white font-bold text-sm leading-tight mb-2 group-hover:text-orange-400 transition-colors duration-200">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
          <span className="text-gray-500 text-xs ml-1">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white font-black text-lg">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-gray-600 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}

const categoryCards = [
  {
    name: 'Parts',
    desc: 'Performance upgrades & OEM replacements',
    color: 'from-orange-900/40 to-transparent',
    icon: '⚙️',
  },
  {
    name: 'Accessories',
    desc: 'Personalize and protect your ride',
    color: 'from-red-900/40 to-transparent',
    icon: '🔧',
  },
  {
    name: 'Apparel',
    desc: 'Ride in style, on and off the bike',
    color: 'from-zinc-800/60 to-transparent',
    icon: '🧥',
  },
  {
    name: 'Gear',
    desc: 'Helmets, gloves, boots & more',
    color: 'from-orange-900/30 to-transparent',
    icon: '🪖',
  },
]

export default function Home() {
  const featured = products.slice(0, 4)

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        {/* Background gradient layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/30 via-[#0a0a0a] to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmOTczMTYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptMCAwdjZoNnYtNmgtNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />

        {/* Large decorative text */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none select-none">
          <span className="text-[20vw] font-black text-white/[0.02] tracking-tighter leading-none" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            MOTOHAUS
          </span>
        </div>

        {/* Orange glow orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 text-orange-400 text-xs font-bold uppercase tracking-widest px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            Free Shipping on Orders Over $99
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-6 text-white" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            BUILT FOR<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">THE RIDE.</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10 font-light leading-relaxed">
            Premium parts, accessories, apparel, and gear for riders who live to ride. No compromises.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="btn-primary text-base px-10 py-4">
              Shop Now
            </Link>
            <Link to="/about" className="btn-outline text-base px-10 py-4">
              Our Story
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '10K+', label: 'Products' },
              { value: '50K+', label: 'Riders Served' },
              { value: '4.9★', label: 'Avg Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-black text-orange-500">{value}</div>
                <div className="text-gray-600 text-xs uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#0f0f0f] border-y border-[#1f1f1f] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $99' },
              { icon: '🔄', title: 'Easy Returns', desc: '30-day hassle-free' },
              { icon: '🔒', title: 'Secure Checkout', desc: '256-bit SSL encryption' },
              { icon: '🏆', title: 'OEM + Aftermarket', desc: 'Top brands in stock' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex items-center justify-center gap-3 py-2">
                <span className="text-2xl">{icon}</span>
                <div className="text-left">
                  <p className="text-white text-sm font-bold">{title}</p>
                  <p className="text-gray-600 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Browse By</p>
            <h2 className="section-title">Categories</h2>
          </div>
          <Link to="/shop" className="text-orange-500 hover:text-orange-400 text-sm font-bold uppercase tracking-widest transition-colors hidden md:block">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categoryCards.map(({ name, desc, color, icon }) => (
            <Link
              key={name}
              to="/shop"
              className="relative card aspect-[3/4] flex flex-col justify-end p-5 overflow-hidden group hover:border-orange-500/40 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-t ${color}`} />
              <div className="absolute top-5 right-5 text-4xl opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                {icon}
              </div>
              <div className="relative z-10">
                <h3 className="text-white font-black text-xl uppercase tracking-tight mb-1 group-hover:text-orange-400 transition-colors duration-200">
                  {name}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                <span className="inline-block mt-3 text-orange-500 text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform duration-200">
                  Shop →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#1f1f1f]">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Top Picks</p>
            <h2 className="section-title">Featured Products</h2>
          </div>
          <Link to="/shop" className="text-orange-500 hover:text-orange-400 text-sm font-bold uppercase tracking-widest transition-colors hidden md:block">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link to="/shop" className="btn-primary">
            Browse All Products
          </Link>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden bg-orange-500 py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-orange-500" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)',
        }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-4" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            JOIN THE MOTOHAUS CREW
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            Get exclusive deals, new arrivals, and riding tips delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-black/20 border border-white/30 text-white placeholder-orange-200/60 px-5 py-3 focus:outline-none focus:border-white transition-colors"
            />
            <button className="bg-[#0a0a0a] text-white font-bold px-8 py-3 uppercase tracking-widest text-sm hover:bg-[#1a1a1a] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
