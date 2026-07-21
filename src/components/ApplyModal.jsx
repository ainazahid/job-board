import { useState } from 'react'
import { X, CheckCircle, Send } from 'lucide-react'
import { getUser, getApplications, setApplications } from '../utils/localStorage'

export default function ApplyModal({ job, onClose }) {
  const user = getUser()
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: '', coverLetter: '', portfolio: ''
  })
  const [success, setSuccess] = useState(false)
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = (e) => {
    e.preventDefault()
    const apps = getApplications()
    setApplications([...apps, {
      id: `app_${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      userEmail: form.email,
      ...form,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending',
    }])
    setSuccess(true)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-up">
        {success ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-600" />
            </div>
            <h3 className="font-bold text-xl text-slate-800 mb-2">Application Submitted!</h3>
            <p className="text-slate-500 text-sm mb-6">Your application for <strong>{job.title}</strong> at {job.company} has been sent. Track it in My Applications.</p>
            <button onClick={onClose} className="btn-primary mx-auto">Done</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <div>
                <h2 className="font-bold text-lg text-slate-800">Apply for this job</h2>
                <p className="text-xs text-slate-400">{job.title} at {job.company}</p>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"><X size={18} /></button>
            </div>
            <form onSubmit={submit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Full Name *</label><input required className="input" value={form.name} onChange={e => set('name', e.target.value)} /></div>
                <div><label className="label">Email *</label><input required type="email" className="input" value={form.email} onChange={e => set('email', e.target.value)} /></div>
              </div>
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+92 3XX XXXXXXX" /></div>
              <div><label className="label">Portfolio / LinkedIn / GitHub</label><input className="input" value={form.portfolio} onChange={e => set('portfolio', e.target.value)} placeholder="https://..." /></div>
              <div><label className="label">Cover Letter</label><textarea className="input resize-none" rows={4} value={form.coverLetter} onChange={e => set('coverLetter', e.target.value)} placeholder="Tell them why you're a great fit..." /></div>
              <button type="submit" className="btn-primary w-full justify-center py-3"><Send size={14} /> Submit Application</button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
