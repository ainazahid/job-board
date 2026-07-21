import { Briefcase, Users, Building2, MapPin } from 'lucide-react'

export default function StatsBar({ jobs }) {
  const stats = [
    { icon: Briefcase, label: 'Active Jobs', value: jobs.length },
    { icon: Building2, label: 'Companies', value: new Set(jobs.map(j => j.company)).size },
    { icon: MapPin, label: 'Remote Jobs', value: jobs.filter(j => j.location.includes('Remote')).length },
    { icon: Users, label: 'Total Applicants', value: jobs.reduce((s, j) => s + j.applicantsCount, 0) },
  ]
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
      {stats.map(({ icon: Icon, label, value }) => (
        <div key={label} className="text-center">
          <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
            <Icon size={18} className="text-white" />
          </div>
          <p className="text-2xl font-black text-white">{value}+</p>
          <p className="text-xs text-emerald-100">{label}</p>
        </div>
      ))}
    </div>
  )
}
