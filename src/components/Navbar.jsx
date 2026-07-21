import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, Menu, X, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import { getUser, clearUser } from '../utils/localStorage'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const user = getUser()

  const logout = () => { clearUser(); navigate('/'); window.location.reload() }

  const links = [
    { to: '/jobs', label: 'Browse Jobs' },
    { to: '/post-job', label: 'Post a Job' },
    ...(user ? [{ to: '/my-applications', label: 'My Applications' }] : []),
    ...(user?.role === 'employer' ? [{ to: '/dashboard', label: 'Dashboard' }] : []),
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <Briefcase size={15} className="text-white" />
          </div>
          <span className="font-extrabold text-lg text-slate-800">RozgaarHub</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.to} to={l.to} className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-700 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-slate-500 flex items-center gap-1.5"><User size={14} /> {user.name}</span>
              <button onClick={logout} className="btn-secondary text-xs px-3 py-1.5"><LogOut size={12} /> Logout</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary text-sm">Sign In</Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(o => !o)} className="md:hidden text-slate-600">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-100 px-5 py-3 space-y-1 bg-white">
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
              {l.label}
            </Link>
          ))}
          {user ? (
            <button onClick={logout} className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-sm font-bold text-brand-700">Sign In</Link>
          )}
        </div>
      )}
    </nav>
  )
}
