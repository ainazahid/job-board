import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { getJobs } from '../utils/localStorage'
import { filterJobs } from '../utils/jobHelpers'
import JobCard from '../components/JobCard'
import FilterSidebar from '../components/FilterSidebar'
import SearchBar from '../components/SearchBar'
import SEOHead from '../components/SEOHead'

const defaultFilters = { search: '', category: 'All', jobType: 'All', location: 'All', experience: 'All', sort: 'newest' }

export default function JobListings() {
  const [params] = useSearchParams()
  const [jobs, setJobsState] = useState([])
  const [filters, setFilters] = useState({
    ...defaultFilters,
    search: params.get('q') || '',
    category: params.get('category') || 'All',
  })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => { setJobsState(getJobs()) }, [])

  const filtered = filterJobs(jobs, filters)

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <SEOHead title="Browse Jobs — RozgaarHub" description="Browse all freelance and remote jobs in Pakistan across web development, design, writing, SEO and more." />

      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-slate-800 mb-1">Browse Jobs</h1>
        <p className="text-slate-500 text-sm">{filtered.length} job{filtered.length !== 1 ? 's' : ''} found</p>
      </div>

      <div className="mb-5 flex gap-2">
        <div className="flex-1">
          <SearchBar value={filters.search} onChange={v => setFilters(f => ({ ...f, search: v }))} />
        </div>
        <button onClick={() => setShowFilters(s => !s)} className="btn-secondary lg:hidden">
          <SlidersHorizontal size={15} /> Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        {/* Filters - desktop always visible, mobile toggle */}
        <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          {showFilters && (
            <button onClick={() => setShowFilters(false)} className="lg:hidden flex items-center gap-1 text-sm text-slate-500 mb-2">
              <X size={14} /> Close filters
            </button>
          )}
          <FilterSidebar filters={filters} setFilters={setFilters} onClear={() => setFilters(defaultFilters)} />
        </div>

        {/* Job grid */}
        <div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <p className="text-5xl mb-3">🔍</p>
              <p className="font-semibold text-slate-600">No jobs match your filters</p>
              <p className="text-sm mt-1">Try adjusting your search or filters</p>
              <button onClick={() => setFilters(defaultFilters)} className="btn-secondary mt-4 mx-auto">Clear Filters</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map(job => <JobCard key={job.id} job={job} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
