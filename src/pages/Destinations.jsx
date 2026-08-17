import { destinations } from '../data'

export default function Destinations() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-orange-400">Destinations</p>
        <h2 className="mt-4 text-5xl font-black">Travel across the world</h2>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {destinations.map((item) => (
          <div key={item.city} className="overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-orange-100">
            <img src={item.image} className="h-96 w-full object-cover" />
            <div className="p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold">{item.city}</h3>
                  <p className="mt-2 text-slate-500">{item.country}</p>
                </div>
                <span className="rounded-full bg-orange-50 px-5 py-2 font-semibold text-orange-500">
                  {item.price}
                </span>
              </div>
              <p className="mt-6 leading-7 text-slate-500">
                Luxury stays, immersive culture, curated activities, and a premium travel experience.
              </p>
              <button className="mt-8 rounded-2xl bg-slate-900 px-6 py-4 font-semibold text-white">
                Explore packages
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
