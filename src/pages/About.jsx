import { Link } from 'react-router-dom'

const team = [
  { name: 'Marcus Reinholt', role: 'Founder & CEO', img: 'https://placehold.co/200x200/111111/f97316?text=MR' },
  { name: 'Elena Vasquez', role: 'Head of Sourcing', img: 'https://placehold.co/200x200/111111/f97316?text=EV' },
  { name: 'Jake Thorn', role: 'Lead Tech Advisor', img: 'https://placehold.co/200x200/111111/f97316?text=JT' },
]

const milestones = [
  { year: '2014', event: 'MOTOHAUS founded in a two-car garage in Austin, TX.' },
  { year: '2016', event: 'First 1,000 orders shipped. Moved into our first warehouse.' },
  { year: '2019', event: 'Launched in-house apparel line. Expanded to 5,000+ SKUs.' },
  { year: '2022', event: 'Opened 3 regional distribution centers. Hit 50K customers.' },
  { year: '2024', event: 'Launched MOTOHAUS Pro loyalty program and mobile app.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 px-4 overflow-hidden border-b border-[#1f1f1f]">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/20 to-transparent" />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 select-none overflow-hidden pointer-events-none flex items-center justify-end pr-8">
          <span className="text-[30vw] font-black leading-none text-orange-500" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>MH</span>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-3">Our Story</p>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-6 leading-none" style={{ fontFamily: 'Impact, Arial Black, sans-serif' }}>
            BUILT FOR<br />THE RIDE.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
            MOTOHAUS was born from a simple belief: riders deserve better. Better parts, better gear, better service — all in one place.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-4">Who We Are</p>
            <h2 className="section-title mb-6">Riders Building for Riders</h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                In 2014, Marcus Reinholt was tired of ordering parts from three different websites, waiting three weeks for delivery, and dealing with call centers that had never thrown a leg over a bike. So he opened MOTOHAUS in a two-car garage in Austin, Texas.
              </p>
              <p>
                From day one, the mandate was clear: carry the best products from the brands riders trust, price them fairly, and ship them fast. Every person on the MOTOHAUS team is a rider. We test what we sell. We ride what we recommend.
              </p>
              <p>
                Today MOTOHAUS ships to all 50 states and Canada, with over 10,000 products across parts, accessories, apparel, and safety gear. We're proud to serve 50,000+ customers — and counting.
              </p>
            </div>
            <Link to="/shop" className="btn-primary mt-8 inline-flex">
              Shop the Collection
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '10K+', label: 'Products in Stock', icon: '📦' },
              { value: '50K+', label: 'Riders Served', icon: '🏍️' },
              { value: '4.9★', label: 'Average Rating', icon: '⭐' },
              { value: '24h', label: 'Avg. Ship Time', icon: '🚀' },
            ].map(({ value, label, icon }) => (
              <div key={label} className="card p-6 text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-3xl font-black text-orange-500 mb-1">{value}</div>
                <div className="text-gray-500 text-xs uppercase tracking-widest">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-[#0f0f0f] border-y border-[#1f1f1f]">
        <div className="max-w-4xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-3 text-center">The Journey</p>
          <h2 className="section-title text-center mb-12">How We Got Here</h2>
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-[#1f1f1f]" />
            <div className="space-y-8">
              {milestones.map(({ year, event }) => (
                <div key={year} className="flex items-start gap-6">
                  <div className="w-16 flex-shrink-0 text-right">
                    <span className="text-orange-500 font-black text-sm">{year}</span>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[1.35rem] top-1.5 w-3 h-3 bg-orange-500 rounded-full border-2 border-[#0f0f0f]" />
                    <p className="text-gray-400 text-sm leading-relaxed pl-2">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-3 text-center">The People</p>
        <h2 className="section-title text-center mb-12">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {team.map(({ name, role, img }) => (
            <div key={name} className="card p-6 text-center group hover:border-orange-500/30 transition-colors duration-300">
              <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full border-2 border-[#2a2a2a] group-hover:border-orange-500 transition-colors duration-300">
                <img src={img} alt={name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-white font-bold text-base">{name}</h3>
              <p className="text-orange-500 text-xs uppercase tracking-widest mt-1">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 text-center border-t border-[#1f1f1f]">
        <h2 className="text-3xl font-black uppercase tracking-tight text-white mb-4">Ready to ride with us?</h2>
        <p className="text-gray-500 mb-8">Browse 10,000+ products built for every kind of rider.</p>
        <div className="flex justify-center gap-4 flex-col sm:flex-row">
          <Link to="/shop" className="btn-primary">Shop Now</Link>
          <Link to="/contact" className="btn-outline">Get in Touch</Link>
        </div>
      </section>
    </>
  )
}
