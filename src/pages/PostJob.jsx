import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, CheckCircle2 } from 'lucide-react'
import { getJobs, setJobs } from '../utils/localStorage'
import { CATEGORIES, LOCATIONS, JOB_TYPES, EXPERIENCE_LEVELS, generateJobSlug, generateJobId } from '../utils/jobHelpers'
import SEOHead from '../components/SEOHead'

export default function PostJob() {
  const navigate = useNavigate()
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    title: '', company: '', location: LOCATIONS[0], jobType: JOB_TYPES[0],
    category: CATEGORIES[0], experience: EXPERIENCE_LEVELS[0],
    currency: 'PKR', salaryMin: '', salaryMax: '',
    skills: '', description: '', deadline: '',
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    const jobs = getJobs()
    const newJob = {
      id: generateJobId(),
      slug: generateJobSlug(form.title, form.location),
      title: form.title,
      company: form.company,
      companyWebsite: '',
      location: form.location,
      jobType: form.jobType,
      category: form.category,
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      experience: form.experience,
      currency: form.currency,
      salaryMin: parseInt(form.salaryMin) || 0,
      salaryMax: parseInt(form.salaryMax) || 0,
      postedDate: new Date().toISOString().split('T')[0],
      deadline: form.deadline || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
      description: form.description,
      responsibilities: ['Deliver high-quality work on time', 'Communicate progress regularly', 'Collaborate with the team'],
      requirements: [`${form.experience} level experience`, 'Strong communication skills', 'Reliable internet connection'],
      applicantsCount: 0,
      featured: false,
    }
    setJobs([newJob, ...jobs])
    setSuccess(true)
    setTimeout(() => navigate(`/jobs/${newJob.slug}`), 1200)
  }

  const Select = ({ label, value, onChange, options }) => (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        <select className="input appearance-none pr-8" value={value} onChange={e => onChange(e.target.value)}>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <SEOHead title="Post a Job — RozgaarHub" description="Post a free job listing and reach thousands of skilled Pakistani freelancers." />

      <h1 className="text-2xl font-extrabold text-slate-800 mb-1">Post a Job</h1>
      <p className="text-slate-500 text-sm mb-6">Reach thousands of skilled freelancers across Pakistan — free.</p>

      {success ? (
        <div className="card p-10 text-center">
          <CheckCircle2 size={40} className="text-emerald-500 mx-auto mb-3" />
          <h2 className="font-bold text-lg text-slate-800">Job Posted Successfully!</h2>
          <p className="text-slate-500 text-sm mt-1">Redirecting to your job listing...</p>
        </div>
      ) : (
        <form onSubmit={submit} className="card p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Job Title *</label><input required className="input" value={form.title} onChange={e => set('title', e.target.value)} placeholder="React.js Developer" /></div>
            <div><label className="label">Company Name *</label><input required className="input" value={form.company} onChange={e => set('company', e.target.value)} placeholder="Your Company" /></div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Select label="Location" value={form.location} onChange={v => set('location', v)} options={LOCATIONS} />
            <Select label="Job Type" value={form.jobType} onChange={v => set('jobType', v)} options={JOB_TYPES} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Select label="Category" value={form.category} onChange={v => set('category', v)} options={CATEGORIES} />
            <Select label="Experience Level" value={form.experience} onChange={v => set('experience', v)} options={EXPERIENCE_LEVELS} />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Select label="Currency" value={form.currency} onChange={v => set('currency', v)} options={['PKR', 'USD']} />
            <div><label className="label">Min Salary</label><input type="number" className="input" value={form.salaryMin} onChange={e => set('salaryMin', e.target.value)} placeholder="50000" /></div>
            <div><label className="label">Max Salary</label><input type="number" className="input" value={form.salaryMax} onChange={e => set('salaryMax', e.target.value)} placeholder="90000" /></div>
          </div>

          <div><label className="label">Required Skills (comma separated)</label><input className="input" value={form.skills} onChange={e => set('skills', e.target.value)} placeholder="React.js, JavaScript, Tailwind CSS" /></div>

          <div><label className="label">Job Description *</label><textarea required className="input resize-none" rows={5} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe the role, responsibilities, and what makes your company great..." /></div>

          <div><label className="label">Application Deadline</label><input type="date" className="input" value={form.deadline} onChange={e => set('deadline', e.target.value)} /></div>

          <button type="submit" className="btn-primary w-full justify-center py-3">Post Job — Free</button>
        </form>
      )}
    </div>
  )
}
