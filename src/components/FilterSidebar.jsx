import { ChevronDown, X } from 'lucide-react'
import { CATEGORIES, LOCATIONS, JOB_TYPES, EXPERIENCE_LEVELS } from '../utils/jobHelpers'

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <select className="input appearance-none pr-8 text-sm" value={value} onChange={e => onChange(e.target.value)}>
          <option value="All">All {label}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  )
}

export default function FilterSidebar({ filters, setFilters, onClear }) {
  const set = (k, v) => setFilters(f => ({ ...f, [k]: v }))

  return (
    <div className="card p-5 space-y-5 sticky top-20">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-800 text-sm">Filters</h3>
        <button onClick={onClear} className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1">
          <X size={11} /> Clear all
        </button>
      </div>

      <Select label="Category" value={filters.category} onChange={v => set('category', v)} options={CATEGORIES} />
      <Select label="Job Type" value={filters.jobType} onChange={v => set('jobType', v)} options={JOB_TYPES} />
      <Select label="Location" value={filters.location} onChange={v => set('location', v)} options={LOCATIONS} />
      <Select label="Experience" value={filters.experience} onChange={v => set('experience', v)} options={EXPERIENCE_LEVELS} />

      <div>
        <label className="label">Sort By</label>
        <div className="relative">
          <select className="input appearance-none pr-8 text-sm" value={filters.sort} onChange={e => set('sort', e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="salary-high">Salary: High to Low</option>
            <option value="salary-low">Salary: Low to High</option>
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}
