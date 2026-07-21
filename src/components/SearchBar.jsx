import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, onSubmit, large }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit?.() }} className={`relative ${large ? 'max-w-2xl mx-auto' : ''}`}>
      <Search size={large ? 20 : 16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        className={`input pl-12 ${large ? 'py-4 text-base rounded-2xl shadow-lg' : ''}`}
        placeholder="Search by job title, company, or skill..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {large && (
        <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5">
          Search
        </button>
      )}
    </form>
  )
}
