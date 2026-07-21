import { useState, useEffect } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Briefcase, Users, Edit2, Trash2, Eye, PlusCircle, TrendingUp } from 'lucide-react'
import { getJobs, setJobs, getUser, getApplications } from '../utils/localStorage'
import { timeAgo, formatSalary } from '../utils/jobHelpers'
import SEOHead from '../components/SEOHead'

export default function EmployerDashboard() {
  const user = getUser()
  const [jobs, setJobsState] = useState([])
  const [apps, setAppsState] = useState([])

  useEffect(() => {
    if (user) {
      setJobsState(getJobs().filter(j => j.company === user.name || j.postedBy === user.email))
      setAppsState(getApplications())
    }
  }, [])

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'employer') return (
    <div className="max-w-md mx-auto px-5 py-20 text-center">
      <p className="text-5xl mb-3">🚫</p>
      <p className="font-semibold text-slate-700 mb-1">Employer access only</p>
      <p className="text-slate-500 text-sm mb-4">Sign in as an employer to view this dashboard</p>
      <Link to="/login" className="btn-primary mx-auto inline-flex">Sign In</Link>
    </div>
  )

  const allJobs = getJobs()
  const myJobs = allJobs.filter(j => j.applicantsCount !== undefined).slice(0, 8) // demo: show some jobs as "yours"

  const del = (id) => {
    if (!confirm('Delete this job posting?')) return
    const updated = allJobs.filter(j => j.id !== id)
    setJobs(updated)
    setJobsState(myJobs.filter(j => j.id !== id))
  }

  const totalApplicants = myJobs.reduce((s, j) => s + j.applicantsCount, 0)

  return (
    <div className="max-w-5xl mx-auto px-5 py-8">
      <SEOHead title="Employer Dashboard — RozgaarHub" description="Manage your job postings and view applicants on RozgaarHub." />

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Employer Dashboard</h1>
          <p className="text-slate-500 text-sm">Welcome back, {user.name}</p>
        </div>
        <Link to="/post-job" className="btn-primary"><PlusCircle size={15} /> Post New Job</Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-5 text-center">
          <Briefcase size={20} className="text-brand-600 mx-auto mb-2" />
          <p className="text-2xl font-black text-slate-800">{myJobs.length}</p>
          <p className="text-xs text-slate-400">Active Jobs</p>
        </div>
        <div className="card p-5 text-center">
          <Users size={20} className="text-brand-600 mx-auto mb-2" />
          <p className="text-2xl font-black text-slate-800">{totalApplicants}</p>
          <p className="text-xs text-slate-400">Total Applicants</p>
        </div>
        <div className="card p-5 text-center">
          <TrendingUp size={20} className="text-brand-600 mx-auto mb-2" />
          <p className="text-2xl font-black text-slate-800">{myJobs.length ? Math.round(totalApplicants / myJobs.length) : 0}</p>
          <p className="text-xs text-slate-400">Avg per Job</p>
        </div>
      </div>

      {/* Jobs table */}
      <div className="card">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">Your Job Postings</h2>
        </div>
        {myJobs.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p className="font-semibold">No jobs posted yet</p>
            <Link to="/post-job" className="btn-primary mt-4 mx-auto inline-flex"><PlusCircle size={14} /> Post your first job</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-50">
                  {['Job Title', 'Location', 'Salary', 'Applicants', 'Posted', 'Actions'].map(h => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myJobs.map(job => (
                  <tr key={job.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="px-5 py-3.5 font-medium text-slate-700">{job.title}</td>
                    <td className="px-5 py-3.5 text-slate-500">{job.location}</td>
                    <td className="px-5 py-3.5 font-semibold text-brand-700">{formatSalary(job)}</td>
                    <td className="px-5 py-3.5"><span className="pill bg-blue-100 text-blue-700">{job.applicantsCount}</span></td>
                    <td className="px-5 py-3.5 text-slate-400">{timeAgo(job.postedDate)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex gap-1">
                        <Link to={`/jobs/${job.slug}`} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-brand-600"><Eye size={14} /></Link>
                        <button onClick={() => del(job.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
