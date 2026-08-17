import { Sparkles } from 'lucide-react'
import { experiences } from '../data'

export default function Experiences() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="rounded-[3rem] bg-gradient-to-r from-rose-100 to-orange-100 p-10">
        <h2 className="text-5xl font-black text-slate-900">Curated experiences</h2>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          From luxury wellness escapes to unforgettable culinary tours, every experience is designed for modern travelers.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {experiences.map((item) => (
          <div key={item} className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-orange-100">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50">
              <Sparkles className="text-orange-400" />
            </div>
            <h3 className="mt-6 text-2xl font-bold">{item}</h3>
            <p className="mt-4 leading-7 text-slate-500">
              Personalized activities with premium hospitality and seamless coordination.
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}
