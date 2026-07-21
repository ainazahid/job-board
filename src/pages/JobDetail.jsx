import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, Clock, Briefcase, DollarSign, Users, CheckCircle2, ArrowLeft, Building2 } from 'lucide-react'
import { getJobs, getUser, hasApplied } from '../utils/localStorage'
import { timeAgo, formatSalary, isRemote } from '../utils/jobHelpers'
import { generateJobPostingSchema, buildMetaDescription, buildPageTitle } from '../utils/seoHelpers'
import ApplyModal from '../components/ApplyModal'
import JobCard from '../components/JobCard'
import SEOHead from '../components/SEOHead'

export default function JobDetail() {
  const { slug } = useParams()
  const [job, setJob] = useState(null)
  const [similar, setSimilar] = useState([])
  const [showApply, setShowApply] = useState(false)
  const user = getUser()

  useEffect(() => {
    const jobs = getJobs()
    const found = jobs.find(j => j.slug === slug)
    setJob(found)
    if (found) {
      setSimilar(jobs.filter(j => j.id !== found.id && j.category === found.category).slice(0, 3))
    }
  }, [slug])

  if (!job) return (
    <div className="max-w-3xl mx-auto px-5 py-20 text-center text-slate-400">
      <p className="text-5xl mb-3">😕</p>
      <p className="font-semibold">Job not found</p>
      <Link to="/jobs" className="btn-primary mt-4 mx-auto inline-flex">Browse Jobs</Link>
    </div>
  )

  const applied = hasApplied(job.id)
  const jsonLd = generateJobPostingSchema(job)

  return (
    <div className="max-w-5xl mx-auto px-5 py-8">
      <SEOHead
        title={buildPageTitle(job)}
        description={buildMetaDescription(job)}
        jsonLd={jsonLd}
        url={`https://rozgaarhub.netlify.app/jobs/${job.slug}`}
      />

      <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-600 mb-5">
        <ArrowLeft size={14} /> Back to jobs
      </Link>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        {/* Main content */}
        <article>
          <div className="card p-6 mb-5">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-700 font-extrabold text-xl shrink-0">
                  {job.company[0]}
                </div>
                <div>
                  <h1 className="text-2xl font-extrabold text-slate-800 leading-snug">{job.title}</h1>
                  <p className="text-slate-500 flex items-center gap-1.5 mt-1"><Building2 size={14} /> {job.company}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 mb-5">
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location} {isRemote(job.location) && '🌍'}</span>
              <span className="flex items-center gap-1.5"><Briefcase size={14} /> {job.jobType}</span>
              <span className="flex items-center gap-1.5"><DollarSign size={14} /> {formatSalary(job)}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> Posted {timeAgo(job.postedDate)}</span>
              <span className="flex items-center gap-1.5"><Users size={14} /> {job.applicantsCount} applicants</span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {job.skills.map(s => <span key={s} className="tag bg-brand-50 text-brand-700">{s}</span>)}
            </div>

            {applied ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 size={16} /> You've applied to this job
              </div>
            ) : (
              <button onClick={() => setShowApply(true)} className="btn-primary px-8 py-3">Apply Now</button>
            )}
          </div>

          {/* Description */}
          <section className="card p-6 mb-5">
            <h2 className="font-bold text-lg text-slate-800 mb-3">Job Description</h2>
            <p className="text-slate-600 leading-relaxed text-sm">{job.description}</p>
          </section>

          {/* Responsibilities */}
          <section className="card p-6 mb-5">
            <h2 className="font-bold text-lg text-slate-800 mb-3">Responsibilities</h2>
            <ul className="space-y-2">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={15} className="text-brand-600 shrink-0 mt-0.5" /> {r}
                </li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="card p-6">
            <h2 className="font-bold text-lg text-slate-800 mb-3">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle2 size={15} className="text-brand-600 shrink-0 mt-0.5" /> {r}
                </li>
              ))}
            </ul>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="card p-5">
            <h3 className="font-bold text-sm text-slate-800 mb-3">Job Overview</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between"><span className="text-slate-400">Category</span><span className="font-medium text-slate-700">{job.category}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Experience</span><span className="font-medium text-slate-700">{job.experience}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Deadline</span><span className="font-medium text-slate-700">{job.deadline}</span></div>
              <div className="flex justify-between"><span className="text-slate-400">Salary</span><span className="font-bold text-brand-700">{formatSalary(job)}</span></div>
            </div>
          </div>

          {similar.length > 0 && (
            <div>
              <h3 className="font-bold text-sm text-slate-800 mb-3">Similar Jobs</h3>
              <div className="space-y-3">
                {similar.map(j => <JobCard key={j.id} job={j} />)}
              </div>
            </div>
          )}
        </aside>
      </div>

      {showApply && <ApplyModal job={job} onClose={() => setShowApply(false)} />}
    </div>
  )
}
