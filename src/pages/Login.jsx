import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Briefcase, Eye, EyeOff, User, Building2 } from 'lucide-react'
import { setUser } from '../utils/localStorage'
import SEOHead from '../components/SEOHead'

export default function Login() {
  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('freelancer')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) return setError('Please fill all fields.')
    if (form.password.length < 4) return setError('Password must be at least 4 characters.')
    setUser({ name: form.name || form.email.split('@')[0], email: form.email, role })
    navigate(role === 'employer' ? '/dashboard' : '/jobs')
  }

  return (
    <div className="min-h-[calc(100vh-130px)] bg-gradient-to-br from-brand-50 via-white to-emerald-50 flex items-center justify-center p-6">
      <SEOHead title="Sign In — RozgaarHub" description="Sign in or create an account on RozgaarHub, Pakistan's job board for freelancers." />
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg">
              <Briefcase size={18} className="text-white" />
            </div>
            <span className="font-extrabold text-2xl text-slate-800">RozgaarHub</span>
          </Link>
        </div>

        <div className="card p-8">
          {/* Tabs */}
          <div className="flex rounded-xl bg-slate-100 p-1 mb-5">
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => { setMode(m); setError('') }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition-all ${mode === m ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'}`}>
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Role select */}
          <div className="grid grid-cols-2 gap-2 mb-5">
            <button onClick={() => setRole('freelancer')} className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${role === 'freelancer' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 text-slate-500'}`}>
              <User size={15} /> Freelancer
            </button>
            <button onClick={() => setRole('employer')} className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all ${role === 'employer' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 text-slate-500'}`}>
              <Building2 size={15} /> Employer
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === 'register' && (
              <div><label className="label">Full Name</label><input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Your Name" /></div>
            )}
            <div><label className="label">Email Address</label><input required type="email" className="input" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" /></div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input required type={showPw ? 'text' : 'password'} className="input pr-10" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
            <button type="submit" className="btn-primary w-full justify-center py-3">{mode === 'login' ? 'Sign In' : 'Create Account'}</button>
          </form>

          <div className="mt-4 p-3 bg-brand-50 rounded-xl text-center">
            <p className="text-xs text-brand-700 font-medium">Demo: use any email + password (min 4 chars)</p>
          </div>
        </div>
        <p className="text-center mt-5 text-slate-400 text-sm"><Link to="/" className="hover:text-slate-600">← Back to Home</Link></p>
      </div>
    </div>
  )
}
