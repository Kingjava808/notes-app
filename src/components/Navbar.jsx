import { NavLink } from 'react-router-dom'

function Navbar() {
  const linkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-semibold ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <nav className="mb-6 flex gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <NavLink to="/" end className={linkClass}>
        All Notes
      </NavLink>
      <NavLink to="/pinned" className={linkClass}>
        Pinned Notes
      </NavLink>
    </nav>
  )
}

export default Navbar
