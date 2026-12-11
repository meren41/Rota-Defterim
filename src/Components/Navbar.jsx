import { Link, NavLink } from 'react-router-dom'
import { CalendarDays, Compass, Plus } from 'lucide-react'
import Logo from './Logo.jsx'
import { usePlanner } from '../context/plannerContext.js'

const linkClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-brand-50 text-brand-800' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
  }`

export default function Navbar() {
  const { stops, openAdd } = usePlanner()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link to="/" className="mr-auto" aria-label="Rota Defterim ana sayfa">
          <Logo />
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            <Compass className="h-4 w-4" />
            <span className="hidden sm:inline">Keşfet</span>
          </NavLink>
          <NavLink to="/plan" className={linkClass}>
            <CalendarDays className="h-4 w-4" />
            <span className="hidden sm:inline">Planım</span>
            {stops.length > 0 && (
              <span className="rounded-full bg-accent-500 px-1.5 py-0.5 text-[11px] leading-none font-bold text-white">
                {stops.length}
              </span>
            )}
          </NavLink>
        </nav>

        <button onClick={() => openAdd()} className="btn-primary ml-2 px-3 sm:px-4">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Özel durak</span>
        </button>
      </div>
    </header>
  )
}
