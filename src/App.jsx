import {
  Compass,
  Globe2,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
} from 'lucide-react'

const destinations = [
  {
    city: 'Santorini',
    country: 'Greece',
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    city: 'Kyoto',
    country: 'Japan',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
  },
  {
    city: 'Swiss Alps',
    country: 'Switzerland',
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
  },
]

const stays = [
  'Ocean-view villas',
  'Boutique city lofts',
  'Remote mountain escapes',
  'Luxury eco resorts',
]

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fffaf5] text-slate-800">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-r from-rose-400 to-orange-300 p-3 text-white shadow-lg shadow-rose-100">
            <Compass size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">LumaTrips</h1>
            <p className="text-sm text-slate-500">Curated escapes worldwide</p>
          </div>
        </div>

        <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#">Destinations</a>
          <a href="#">Experiences</a>
          <a href="#">Stays</a>
          <a href="#">Reviews</a>
        </nav>

        <button className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-200 transition hover:-translate-y-0.5">
          Start planning
        </button>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-6">
        <section className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 text-sm font-medium text-rose-500 shadow-sm">
              <Sparkles size={16} />
              Handpicked stays with premium experiences
            </div>

            <h2 className="max-w-2xl text-5xl font-black leading-tight text-slate-900 md:text-7xl">
              Discover colorful journeys crafted for modern travelers.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
              Explore dreamy coastlines, vibrant cities, and calming retreats with a luxury booking experience inspired by the world’s best travel platforms.
            </p>

            <div className="mt-10 flex flex-col gap-4 rounded-[2rem] bg-white p-5 shadow-2xl shadow-orange-100 md:flex-row md:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4">
                <Search className="text-rose-400" size={20} />
                <input
                  className="w-full border-none bg-transparent text-sm outline-none"
                  placeholder="Search destinations or stays"
                />
              </div>
              <button className="rounded-2xl bg-gradient-to-r from-rose-400 via-orange-300 to-amber-300 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-200">
                Explore now
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { icon: Globe2, label: '120+ countries' },
                { icon: ShieldCheck, label: 'Trusted stays' },
                { icon: Plane, label: 'Flexible trips' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-lg shadow-slate-100">
                  <item.icon className="text-orange-400" size={22} />
                  <span className="font-medium text-slate-600">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-10 h-44 w-44 rounded-full bg-rose-200 blur-3xl" />
            <div className="absolute bottom-10 right-0 h-44 w-44 rounded-full bg-orange-200 blur-3xl" />

            <div className="relative grid gap-5 md:grid-cols-2">
              <div className="space-y-5">
                <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-rose-100">
                  <img
                    className="h-80 w-full rounded-[1.5rem] object-cover"
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                    alt="Beach"
                  />
                </div>
                <div className="rounded-[2rem] bg-slate-900 p-6 text-white shadow-2xl shadow-slate-200">
                  <div className="flex items-center gap-2 text-orange-300">
                    <Star fill="currentColor" size={18} />
                    <span className="text-sm font-semibold">4.9 average rating</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">12k+ happy explorers</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Travelers love our curated stays, smooth booking, and memorable experiences.
                  </p>
                </div>
              </div>

              <div className="space-y-5 pt-10">
                <div className="rounded-[2rem] bg-gradient-to-br from-orange-100 to-rose-100 p-6 shadow-2xl shadow-orange-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">Trending escape</p>
                      <h3 className="mt-2 text-3xl font-bold">Bali Retreat</h3>
                    </div>
                    <Trees className="text-green-500" size={36} />
                  </div>
                  <p className="mt-5 text-sm leading-6 text-slate-600">
                    Relax in tropical villas with wellness experiences and ocean sunsets.
                  </p>
                </div>

                <div className="overflow-hidden rounded-[2rem] bg-white p-3 shadow-2xl shadow-orange-100">
                  <img
                    className="h-[24rem] w-full rounded-[1.5rem] object-cover"
                    src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=900&q=80"
                    alt="City"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-400">
                Popular destinations
              </p>
              <h3 className="mt-3 text-4xl font-bold text-slate-900">
                Find your next unforgettable stay
              </h3>
            </div>
            <button className="hidden rounded-full border border-slate-200 bg-white px-6 py-3 font-medium shadow-sm md:block">
              View all destinations
            </button>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {destinations.map((destination) => (
              <article
                key={destination.city}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-slate-100 transition hover:-translate-y-2"
              >
                <div className="overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.city}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-2xl font-bold">{destination.city}</h4>
                      <p className="mt-1 text-slate-500">{destination.country}</p>
                    </div>
                    <div className="rounded-2xl bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-500">
                      5 nights
                    </div>
                  </div>
                  <button className="mt-6 w-full rounded-2xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-slate-800">
                    Reserve your stay
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 rounded-[3rem] bg-white p-10 shadow-2xl shadow-orange-100">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
                Why travelers choose us
              </p>
              <h3 className="mt-4 text-4xl font-bold text-slate-900">
                Elevated travel planning with a luxury aesthetic.
              </h3>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
                Every trip is designed with thoughtful recommendations, flexible booking, and beautiful stays tailored to your style.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {stays.map((stay) => (
                <div key={stay} className="rounded-[2rem] bg-gradient-to-br from-rose-50 to-orange-50 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-md">
                    <Sparkles className="text-rose-400" />
                  </div>
                  <h4 className="mt-6 text-xl font-bold">{stay}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    Thoughtfully curated spaces with premium comfort, modern interiors, and inspiring surroundings.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
