export default function Booking() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="rounded-[3rem] bg-white p-10 shadow-2xl shadow-orange-100">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-[0.3em] text-orange-400">Booking</p>
            <h2 className="mt-4 text-5xl font-black">Plan your next escape</h2>
            <p className="mt-6 text-lg leading-8 text-slate-500">
              Complete booking experience with traveler information, destination selection, and premium support.
            </p>
          </div>

          <form className="space-y-5">
            <input className="w-full rounded-2xl border border-orange-100 p-4 outline-none" placeholder="Full name" />
            <input className="w-full rounded-2xl border border-orange-100 p-4 outline-none" placeholder="Email address" />
            <select className="w-full rounded-2xl border border-orange-100 p-4 outline-none">
              <option>Select destination</option>
              <option>Santorini</option>
              <option>Kyoto</option>
              <option>Swiss Alps</option>
            </select>
            <textarea className="h-36 w-full rounded-2xl border border-orange-100 p-4 outline-none" placeholder="Travel preferences" />
            <button className="w-full rounded-2xl bg-gradient-to-r from-rose-400 to-orange-300 py-4 font-semibold text-white">
              Submit booking request
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
