import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Calendar, ExternalLink } from 'lucide-react'
import { getApplications, getUser } from '../utils/localStorage'
import { getJobs } from '../utils/localStorage'
import SEOHead from '../components/SEOHead'

const statusColor = {
  pending: 'bg-amber-100 text-amber-700',
  reviewed: 'bg-blue-100 text-blue-700',
  accepted: 'bg-emerald-100 text-emerald-700',
  rejected: 'bg-red-100 text-red-700',
}

export default function MyApplications() {
  const [apps, setApps] = useState([])
  const [jobs, setJobsState] = useState([])
  const user = getUser()

  useEffect(() => {
    setJobsState(getJobs())
    if (user) setApps(getApplications().filter(a => a.userEmail === user.email))
  }, [])

  if (!user) return (
    <div className="max-w-md mx-auto px-5 py-20 text-center">
      <p className="text-5xl mb-3">🔒</p>
      <p className="font-semibold text-slate-700 mb-1">Please sign in</p>
      <p className="text-slate-500 text-sm mb-4">Sign in to view your job applications</p>
      <Link to="/login" className="btn-primary mx-auto inline-flex">Sign In</Link>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <SEOHead title="My Applications — RozgaarHub" description="Track your job applications on RozgaarHub." />
      <h1 className="text-2xl font-extrabold text-slate-800 mb-1">My Applications</h1>
      <p className="text-slate-500 text-sm mb-6">{apps.length} application{apps.length !== 1 ? 's' : ''} submitted</p>

      {apps.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Briefcase size={40} className="mx-auto mb-3" />
          <p className="font-semibold text-slate-600">No applications yet</p>
          <Link to="/jobs" className="btn-primary mt-4 mx-auto inline-flex">Browse Jobs</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {apps.map(app => {
            const job = jobs.find(j => j.id === app.jobId)
            return (
              <div key={app.id} className="card p-5 flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800">{app.jobTitle}</h3>
                  <p className="text-sm text-slate-500">{app.company}</p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1"><Calendar size={11} /> Applied {app.appliedDate}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`pill ${statusColor[app.status]}`}>{app.status}</span>
                  {job && <Link to={`/jobs/${job.slug}`} className="text-brand-600 hover:text-brand-700"><ExternalLink size={16} /></Link>}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
