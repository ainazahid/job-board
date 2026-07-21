const KEYS = {
  JOBS: 'rh_jobs',
  USER: 'rh_user',
  APPLICATIONS: 'rh_applications',
}

export const get = (key) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null } catch { return null } }
export const set = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)) } catch {} }

export const getJobs = () => get(KEYS.JOBS) || []
export const setJobs = (jobs) => set(KEYS.JOBS, jobs)

export const getUser = () => get(KEYS.USER)
export const setUser = (u) => set(KEYS.USER, u)
export const clearUser = () => localStorage.removeItem(KEYS.USER)

export const getApplications = () => get(KEYS.APPLICATIONS) || []
export const setApplications = (apps) => set(KEYS.APPLICATIONS, apps)

export const hasApplied = (jobId) => {
  const user = getUser()
  if (!user) return false
  return getApplications().some(a => a.jobId === jobId && a.userEmail === user.email)
}

export const KEYS_EXPORT = KEYS
