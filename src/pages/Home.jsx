import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { getJobs } from '../utils/localStorage'
import SearchBar from '../components/SearchBar'
import CategoryPills from '../components/CategoryPills'
import StatsBar from '../components/StatsBar'
import JobCard from '../components/JobCard'
import SEOHead from '../components/SEOHead'

export default function Home() {
  const [jobs, setJobsState] = useState([])
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => { setJobsState(getJobs()) }, [])

  const featured = jobs.filter(j => j.featured).slice(0, 6)
  const goSearch = () => navigate(`/jobs${search ? `?q=${encodeURIComponent(search)}` : ''}`)

  return (
    <div>
      <SEOHead
        title="RozgaarHub — Find Freelance & Remote Jobs in Pakistan"
        description="Pakistan's leading job board for freelancers. Browse remote and on-site jobs in web development, design, content writing, SEO and more."
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-white font-medium mb-6">
            <Sparkles size={13} /> Pakistan's #1 Freelance Job Board
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Find your next gig.<br />Work from anywhere in Pakistan.
          </h1>
          <p className="text-emerald-100 text-lg mb-8">Remote, on-site, and freelance jobs in tech, design, writing & more.</p>
          <SearchBar value={search} onChange={setSearch} onSubmit={goSearch} large />
        </div>
        <StatsBar jobs={jobs} />
      </section>

      {/* Categories */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-xl font-bold text-slate-800 mb-5 text-center">Browse by Category</h2>
        <CategoryPills active="All" onSelect={(cat) => navigate(`/jobs?category=${encodeURIComponent(cat)}`)} />
      </section>

      {/* Featured Jobs */}
      <section className="py-8 px-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-slate-800">Featured Jobs</h2>
          <Link to="/jobs" className="text-sm font-semibold text-brand-600 hover:underline flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map(job => <JobCard key={job.id} job={job} />)}
        </div>
      </section>

      {/* CTA for employers */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <div className="card p-10 text-center bg-gradient-to-br from-slate-50 to-emerald-50 border-brand-100">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Hiring? Post a job for free.</h2>
          <p className="text-slate-500 mb-6">Reach thousands of skilled Pakistani freelancers and remote workers.</p>
          <Link to="/post-job" className="btn-primary mx-auto px-8 py-3">Post a Job <ArrowRight size={14} /></Link>
        </div>
      </section>
    </div>
  )
}
