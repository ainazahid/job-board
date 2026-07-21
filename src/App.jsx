import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import JobListings from './pages/JobListings'
import JobDetail from './pages/JobDetail'
import PostJob from './pages/PostJob'
import MyApplications from './pages/MyApplications'
import Login from './pages/Login'
import EmployerDashboard from './pages/EmployerDashboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<JobListings />} />
            <Route path="/jobs/:slug" element={<JobDetail />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/my-applications" element={<MyApplications />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<EmployerDashboard />} />
          </Routes>
        </div>
        <footer className="bg-slate-900 text-slate-400 py-8 px-6 text-center text-sm mt-12">
          <p className="text-white font-bold mb-1">🇵🇰 RozgaarHub</p>
          <p>Pakistan's job board for freelancers and remote workers · Built with React + Tailwind CSS</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}
