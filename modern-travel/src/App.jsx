const destinations = [
  {
    name: 'Santorini Escape',
    desc: 'Sunset villas, cliffside dining and private yacht moments.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Kyoto Bloom',
    desc: 'Ancient temples blended with futuristic luxury stays.',
    image: 'https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Swiss Alpine',
    desc: 'Glass cabins above the clouds with curated experiences.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
  }
]

export default function App() {
  return (
    <div className="overflow-hidden text-white">
      <section className="relative px-6 pb-24 pt-8 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.15),transparent_30%),radial-gradient(circle_at_top,rgba(251,113,133,0.18),transparent_25%)]" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide text-cyan-300">TravelNova</h1>
          </div>
          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#">Destinations</a>
            <a href="#">Experiences</a>
            <a href="#">Stories</a>
            <a href="#">Contact</a>
          </div>
          <button className="rounded-full bg-gradient-to-r from-ocean to-aurora px-5 py-3 text-sm font-semibold shadow-lg shadow-cyan-500/30">
            Plan Your Journey
          </button>
        </nav>

        <div className="mx-auto mt-20 grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              ✨ Curated premium travel experiences
            </div>
            <h2 className="max-w-2xl text-5xl font-black leading-tight md:text-7xl">
              Explore the world with a futuristic travel aesthetic.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
              TravelNova blends immersive luxury destinations, AI-crafted itineraries and vibrant design into one unforgettable travel platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-7 py-4 font-semibold text-slate-900 transition hover:scale-105">
                Start Exploring
              </button>
              <button className="rounded-full border border-white/20 bg-white/5 px-7 py-4 font-semibold backdrop-blur-lg transition hover:bg-white/10">
                Watch Showcase
              </button>
            </div>

            <div className="mt-14 flex flex-wrap gap-8 text-slate-300">
              <div>
                <p className="text-3xl font-bold text-white">50K+</p>
                <p>Luxury Travelers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">120+</p>
                <p>Global Destinations</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">4.9★</p>
                <p>Guest Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-cyan-400/30 blur-3xl" />
            <div className="absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-pink-400/30 blur-3xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl">
              <img
                className="h-[520px] w-full rounded-[1.5rem] object-cover"
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80"
                alt="Travel"
              />

              <div className="absolute bottom-10 left-10 rounded-3xl border border-white/10 bg-slate-950/70 p-5 backdrop-blur-xl">
                <p className="text-sm text-cyan-200">Next departure</p>
                <h3 className="mt-2 text-2xl font-bold">Maldives Horizon</h3>
                <p className="mt-2 text-sm text-slate-300">7 days · Ocean villas · Private dining</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3rem] text-cyan-300">Trending escapes</p>
            <h3 className="mt-3 text-4xl font-bold">Discover colorful destinations</h3>
          </div>
          <button className="hidden rounded-full border border-white/10 bg-white/5 px-6 py-3 md:block">
            View all trips
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {destinations.map((destination) => (
            <article
              key={destination.name}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition hover:-translate-y-2 hover:bg-white/10"
            >
              <div className="overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <h4 className="text-2xl font-bold">{destination.name}</h4>
                <p className="mt-3 leading-7 text-slate-300">{destination.desc}</p>
                <button className="mt-6 rounded-full bg-gradient-to-r from-sunset to-aurora px-5 py-3 font-semibold">
                  Explore destination
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
