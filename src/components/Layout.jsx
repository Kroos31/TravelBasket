import { Compass } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#fffaf5] text-slate-800">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-r from-rose-400 to-orange-300 p-3 text-white shadow-lg shadow-rose-100">
            <Compass size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">LumaTrips</h1>
            <p className="text-sm text-slate-500">Luxury modern travel</p>
          </div>
        </Link>

        <nav className="flex gap-6 text-sm font-semibold text-slate-600">
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/booking">Booking</Link>
        </nav>
      </header>

      <Outlet />

      <footer className="mt-24 border-t border-orange-100 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row">
          <div>
            <h3 className="text-2xl font-bold">LumaTrips</h3>
            <p className="mt-2 max-w-md text-slate-500">
              Premium travel experiences with modern stays and seamless planning.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm text-slate-500">
            <div>
              <p className="font-semibold text-slate-800">Company</p>
              <p className="mt-2">About</p>
              <p>Careers</p>
            </div>
            <div>
              <p className="font-semibold text-slate-800">Support</p>
              <p className="mt-2">Contact</p>
              <p>FAQs</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
