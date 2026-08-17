import { Globe2, Plane, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { destinations } from '../data'

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-6">
      <section className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 text-sm font-medium text-rose-500 shadow-sm">
            <Sparkles size={16} /> Premium travel curated for you
          </div>

          <h2 className="text-5xl font-black leading-tight text-slate-900 md:text-7xl">
            Explore dreamy destinations with modern luxury.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            Beautiful stays, personalized experiences, and seamless booking in one elegant platform.
          </p>

          <div className="mt-10 flex flex-col gap-4 rounded-[2rem] bg-white p-5 shadow-2xl shadow-orange-100 md:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
              <Search className="text-rose-400" size={20} />
              <input className="w-full bg-transparent outline-none" placeholder="Search destinations" />
            </div>
            <button className="rounded-2xl bg-gradient-to-r from-rose-400 to-orange-300 px-8 py-4 font-semibold text-white">
              Discover
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-5">
            {[
              { icon: Globe2, label: '120+ Countries' },
              { icon: ShieldCheck, label: 'Secure Booking' },
              { icon: Plane, label: 'Flexible Trips' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lg">
                <item.icon className="text-orange-400" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <img
            className="h-[42rem] w-full rounded-[3rem] object-cover shadow-2xl shadow-orange-100"
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
          />
        </div>
      </section>

      <section className="mt-24">
        <div className="flex items-center justify-between">
          <h3 className="text-4xl font-bold">Trending destinations</h3>
          <Link to="/destinations" className="rounded-full bg-white px-5 py-3 shadow-md">
            View all
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <div key={destination.city} className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
              <img src={destination.image} className="h-64 w-full object-cover" />
              <div className="p-5">
                <h4 className="text-2xl font-bold">{destination.city}</h4>
                <p className="mt-1 text-slate-500">{destination.country}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-semibold text-orange-500">{destination.price}</span>
                  <button className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
