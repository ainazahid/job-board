import { Link } from 'react-router-dom'
import { MapPin, Clock, Briefcase, Star } from 'lucide-react'
import { timeAgo, formatSalary, isRemote } from '../utils/jobHelpers'
import { hasApplied } from '../utils/localStorage'

export default function JobCard({ job }) {
  const applied = hasApplied(job.id)
  return (
    <Link to={`/jobs/${job.slug}`} className="block card p-5 hover:shadow-md hover:border-brand-200 transition-all group animate-fade-up">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {job.featured && <span className="pill bg-amber-100 text-amber-700"><Star size={10} className="mr-1 fill-amber-700" />Featured</span>}
            {applied && <span className="pill bg-emerald-100 text-emerald-700">✓ Applied</span>}
          </div>
          <h3 className="font-bold text-slate-800 group-hover:text-brand-700 transition-colors text-base leading-snug">{job.title}</h3>
          <p className="text-sm text-slate-500 mt-0.5">{job.company}</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-700 font-extrabold shrink-0">
          {job.company[0]}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 mb-3 mt-3">
        <span className="flex items-center gap-1"><MapPin size={12} /> {job.location} {isRemote(job.location) && '🌍'}</span>
        <span className="flex items-center gap-1"><Briefcase size={12} /> {job.jobType}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {timeAgo(job.postedDate)}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.skills.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}
        {job.skills.length > 4 && <span className="tag">+{job.skills.length - 4}</span>}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <span className="font-bold text-brand-700 text-sm">{formatSalary(job)}</span>
        <span className="text-xs text-slate-400">{job.applicantsCount} applicants</span>
      </div>
    </Link>
  )
}
