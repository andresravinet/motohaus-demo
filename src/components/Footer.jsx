import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0f0f0f] border-t border-[#1f1f1f] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-3xl font-black tracking-tighter text-white" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
                MOTO<span className="text-orange-500">HAUS</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Built for the Ride. Premium parts, accessories, apparel, and gear for riders who demand more.
            </p>
            <div className="flex gap-3 mt-5">
              {['FB', 'IG', 'YT', 'TW'].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-xs font-bold text-gray-500 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">Shop</h4>
            <ul className="space-y-2">
              {['Parts', 'Accessories', 'Apparel', 'Gear', 'New Arrivals', 'Sale'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="text-gray-500 hover:text-orange-500 text-sm transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">Company</h4>
            <ul className="space-y-2">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
                { label: 'Careers', to: '/about' },
                { label: 'Press', to: '/about' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-gray-500 hover:text-orange-500 text-sm transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4 pb-2 border-b border-[#1f1f1f]">Support</h4>
            <ul className="space-y-2">
              {['Shipping Info', 'Returns & Exchanges', 'Order Tracking', 'FAQ', 'Warranty'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-orange-500 text-sm transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-1">Customer Support</p>
              <a href="tel:+18005555555" className="text-orange-500 font-bold text-sm hover:text-orange-400 transition-colors">
                1-800-555-5555
              </a>
              <p className="text-gray-600 text-xs mt-1">Mon–Fri, 8am–6pm CST</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[#1f1f1f] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {currentYear} MOTOHAUS, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-gray-600 hover:text-gray-400 text-xs transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
