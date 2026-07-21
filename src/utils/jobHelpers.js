export const CATEGORIES = [
  'Web Development', 'Mobile App Development', 'Graphic Design',
  'Content Writing & Copywriting', 'SEO & Digital Marketing',
  'Data Entry & Virtual Assistant', 'Video Editing', 'UI/UX Design',
  'WordPress Development', 'Social Media Management',
]

export const LOCATIONS = [
  'Remote (Worldwide)', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi',
  'Faisalabad', 'Multan', 'Peshawar', 'Pakpattan', 'Sahiwal', 'Other Pakistani Cities',
]

export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance']
export const EXPERIENCE_LEVELS = ['Entry Level', 'Intermediate', 'Expert']

export const slugify = (text) =>
  text.toString().toLowerCase().trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const generateJobSlug = (title, location) => `${slugify(title)}-${slugify(location)}`

export const generateJobId = () => `job_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

export const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days/7) > 1 ? 's' : ''} ago`
  return `${Math.floor(days / 30)} month${Math.floor(days/30) > 1 ? 's' : ''} ago`
}

export const formatSalary = (job) => {
  if (job.currency === 'PKR') {
    return `PKR ${(job.salaryMin/1000).toFixed(0)}k - ${(job.salaryMax/1000).toFixed(0)}k`
  }
  return `$${job.salaryMin.toLocaleString()} - $${job.salaryMax.toLocaleString()}`
}

export const isRemote = (location) => location.toLowerCase().includes('remote')

export const filterJobs = (jobs, filters) => {
  let result = [...jobs]
  const { search, category, jobType, location, experience, minSalary, sort } = filters

  if (search?.trim()) {
    const q = search.toLowerCase()
    result = result.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.skills.some(s => s.toLowerCase().includes(q))
    )
  }
  if (category && category !== 'All') result = result.filter(j => j.category === category)
  if (jobType && jobType !== 'All') result = result.filter(j => j.jobType === jobType)
  if (location && location !== 'All') result = result.filter(j => j.location === location)
  if (experience && experience !== 'All') result = result.filter(j => j.experience === experience)
  if (minSalary) result = result.filter(j => j.salaryMax >= minSalary)

  if (sort === 'salary-high') result.sort((a, b) => b.salaryMax - a.salaryMax)
  else if (sort === 'salary-low') result.sort((a, b) => a.salaryMin - b.salaryMin)
  else result.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))

  return result
}
