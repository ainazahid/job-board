import { getJobs, setJobs } from './localStorage'
import { generateJobSlug } from './jobHelpers'

const raw = [
  { title: 'React.js Frontend Developer', company: 'TechNova Solutions', location: 'Lahore', jobType: 'Full-time', category: 'Web Development', skills: ['React.js','JavaScript','Tailwind CSS','Git'], experience: 'Intermediate', currency: 'PKR', salaryMin: 80000, salaryMax: 150000, daysAgo: 1, deadlineDays: 20, desc: 'We are looking for a skilled React.js developer to join our growing team. You will build responsive web applications and collaborate with our design team to deliver pixel-perfect UIs.' },
  { title: 'Laravel Backend Developer', company: 'CodeCrafters Pvt Ltd', location: 'Karachi', jobType: 'Full-time', category: 'Web Development', skills: ['Laravel','PHP','MySQL','REST APIs'], experience: 'Intermediate', currency: 'PKR', salaryMin: 90000, salaryMax: 160000, daysAgo: 2, deadlineDays: 25, desc: 'Join our backend team to build scalable APIs and manage database architecture for our growing SaaS platform serving clients across Pakistan.' },
  { title: 'Full Stack Developer (React + Laravel)', company: 'Quantum Digital', location: 'Remote (Worldwide)', jobType: 'Contract', category: 'Web Development', skills: ['React.js','Laravel','MySQL','REST APIs'], experience: 'Expert', currency: 'USD', salaryMin: 2500, salaryMax: 4500, daysAgo: 0, deadlineDays: 15, desc: 'Remote contract position for an experienced full stack developer. Work with an international team building e-commerce platforms.' },
  { title: 'Flutter Mobile App Developer', company: 'AppSphere Technologies', location: 'Islamabad', jobType: 'Full-time', category: 'Mobile App Development', skills: ['Flutter','Dart','Firebase','REST APIs'], experience: 'Intermediate', currency: 'PKR', salaryMin: 85000, salaryMax: 145000, daysAgo: 3, deadlineDays: 18, desc: 'Build beautiful cross-platform mobile applications using Flutter. Experience with Firebase and state management required.' },
  { title: 'WordPress Developer', company: 'Pixel Forge Studio', location: 'Lahore', jobType: 'Part-time', category: 'WordPress Development', skills: ['WordPress','PHP','CSS','Elementor'], experience: 'Entry Level', currency: 'PKR', salaryMin: 40000, salaryMax: 70000, daysAgo: 4, deadlineDays: 14, desc: 'Looking for a WordPress developer to build and customize client websites using Elementor and custom PHP plugins.' },
  { title: 'SEO Specialist', company: 'RankBoost Marketing', location: 'Remote (Worldwide)', jobType: 'Full-time', category: 'SEO & Digital Marketing', skills: ['On-Page SEO','Technical SEO','Google Analytics','Keyword Research'], experience: 'Intermediate', currency: 'USD', salaryMin: 800, salaryMax: 1500, daysAgo: 1, deadlineDays: 21, desc: 'We need an SEO specialist to improve organic rankings for our portfolio of client websites. Must have proven track record of ranking sites.' },
  { title: 'Junior Web Developer', company: 'BrightPath Solutions', location: 'Faisalabad', jobType: 'Full-time', category: 'Web Development', skills: ['HTML','CSS','JavaScript','React.js'], experience: 'Entry Level', currency: 'PKR', salaryMin: 45000, salaryMax: 75000, daysAgo: 0, deadlineDays: 30, desc: 'Great opportunity for a fresh graduate to start their career. We provide mentorship and hands-on training in modern web technologies.' },
  { title: 'Content Writer (Tech Niche)', company: 'WriteWell Agency', location: 'Remote (Worldwide)', jobType: 'Freelance', category: 'Content Writing & Copywriting', skills: ['SEO Writing','Research','WordPress','Copywriting'], experience: 'Entry Level', currency: 'USD', salaryMin: 400, salaryMax: 900, daysAgo: 5, deadlineDays: 10, desc: 'Write engaging, SEO-optimized blog posts for tech companies. Flexible freelance schedule, payment per article or monthly retainer available.' },
  { title: 'UI/UX Designer', company: 'DesignHive Studio', location: 'Karachi', jobType: 'Full-time', category: 'UI/UX Design', skills: ['Figma','Adobe XD','Wireframing','Prototyping'], experience: 'Intermediate', currency: 'PKR', salaryMin: 70000, salaryMax: 130000, daysAgo: 2, deadlineDays: 22, desc: 'Design intuitive user interfaces for web and mobile applications. Collaborate closely with developers to ensure pixel-perfect implementation.' },
  { title: 'Virtual Assistant (Data Entry)', company: 'RemoteWorks International', location: 'Remote (Worldwide)', jobType: 'Part-time', category: 'Data Entry & Virtual Assistant', skills: ['MS Excel','Data Entry','Email Management','Attention to Detail'], experience: 'Entry Level', currency: 'USD', salaryMin: 300, salaryMax: 600, daysAgo: 3, deadlineDays: 12, desc: 'Support international clients with data entry, calendar management, and administrative tasks. Flexible hours, great for students.' },
  { title: 'Graphic Designer', company: 'CreativeWorks Pakistan', location: 'Rawalpindi', jobType: 'Full-time', category: 'Graphic Design', skills: ['Adobe Photoshop','Illustrator','Branding','Social Media Graphics'], experience: 'Intermediate', currency: 'PKR', salaryMin: 55000, salaryMax: 95000, daysAgo: 1, deadlineDays: 17, desc: 'Create stunning visual content for social media, marketing campaigns, and brand identity projects for diverse clients.' },
  { title: 'React Native Developer', company: 'MobileFirst Tech', location: 'Remote (Worldwide)', jobType: 'Contract', category: 'Mobile App Development', skills: ['React Native','JavaScript','REST APIs','Redux'], experience: 'Expert', currency: 'USD', salaryMin: 2000, salaryMax: 3500, daysAgo: 4, deadlineDays: 20, desc: 'Build and maintain cross-platform mobile apps for a fast-growing fintech startup. 6-month contract with possibility of extension.' },
  { title: 'Video Editor', company: 'ViralCut Media', location: 'Remote (Worldwide)', jobType: 'Freelance', category: 'Video Editing', skills: ['Adobe Premiere Pro','After Effects','Color Grading'], experience: 'Intermediate', currency: 'USD', salaryMin: 500, salaryMax: 1200, daysAgo: 6, deadlineDays: 9, desc: 'Edit short-form and long-form video content for YouTube and social media clients. Fast turnaround required.' },
  { title: 'Digital Marketing Executive', company: 'GrowthHack Pakistan', location: 'Multan', jobType: 'Full-time', category: 'SEO & Digital Marketing', skills: ['Google Ads','Facebook Ads','SEO','Analytics'], experience: 'Entry Level', currency: 'PKR', salaryMin: 50000, salaryMax: 85000, daysAgo: 2, deadlineDays: 19, desc: 'Manage digital marketing campaigns across Google and social media platforms for local and international clients.' },
  { title: 'Social Media Manager', company: 'BuzzLine Agency', location: 'Remote (Worldwide)', jobType: 'Part-time', category: 'Social Media Management', skills: ['Content Strategy','Canva','Instagram','Analytics'], experience: 'Entry Level', currency: 'USD', salaryMin: 350, salaryMax: 700, daysAgo: 1, deadlineDays: 16, desc: 'Manage social media accounts for multiple brands. Create content calendars, schedule posts, and analyze engagement metrics.' },
  { title: 'Senior Laravel Developer', company: 'Apex Software House', location: 'Peshawar', jobType: 'Full-time', category: 'Web Development', skills: ['Laravel','PHP','MySQL','Docker','AWS'], experience: 'Expert', currency: 'PKR', salaryMin: 130000, salaryMax: 220000, daysAgo: 3, deadlineDays: 25, desc: 'Lead backend development for enterprise SaaS applications. Mentor junior developers and architect scalable solutions.' },
  { title: 'Frontend Developer (Vue.js)', company: 'NextWave Systems', location: 'Pakpattan', jobType: 'Full-time', category: 'Web Development', skills: ['Vue.js','JavaScript','CSS3','Git'], experience: 'Intermediate', currency: 'PKR', salaryMin: 65000, salaryMax: 110000, daysAgo: 0, deadlineDays: 28, desc: 'Build modern web interfaces using Vue.js for a growing local startup. Hybrid work option available for Pakpattan-based candidates.' },
  { title: 'SEO Content Writer', company: 'ContentForge Hub', location: 'Sahiwal', jobType: 'Freelance', category: 'Content Writing & Copywriting', skills: ['SEO Writing','Keyword Research','WordPress'], experience: 'Entry Level', currency: 'PKR', salaryMin: 25000, salaryMax: 45000, daysAgo: 2, deadlineDays: 11, desc: 'Write SEO-optimized articles for local business blogs. Great opportunity for students or fresh graduates to build a portfolio.' },
  { title: 'PHP Developer', company: 'WebCrafters PK', location: 'Other Pakistani Cities', jobType: 'Full-time', category: 'Web Development', skills: ['PHP','MySQL','jQuery','Bootstrap'], experience: 'Entry Level', currency: 'PKR', salaryMin: 45000, salaryMax: 80000, daysAgo: 5, deadlineDays: 13, desc: 'Maintain and develop PHP-based web applications for small business clients. Training provided for the right candidate.' },
  { title: 'E-commerce Web Developer (Shopify/WooCommerce)', company: 'CommerceCraft Solutions', location: 'Remote (Worldwide)', jobType: 'Contract', category: 'Web Development', skills: ['WooCommerce','Shopify','PHP','React.js'], experience: 'Intermediate', currency: 'USD', salaryMin: 1200, salaryMax: 2200, daysAgo: 1, deadlineDays: 23, desc: 'Build and customize e-commerce stores for international clients. Experience with both Shopify and WooCommerce platforms required.' },
]

export const seedJobs = () => {
  if (getJobs().length > 0) return

  const jobs = raw.map((j, i) => {
    const postedDate = new Date(Date.now() - j.daysAgo * 86400000).toISOString().split('T')[0]
    const deadline = new Date(Date.now() + j.deadlineDays * 86400000).toISOString().split('T')[0]
    return {
      id: `job_${1000 + i}`,
      slug: generateJobSlug(j.title, j.location),
      title: j.title,
      company: j.company,
      companyWebsite: '',
      location: j.location,
      jobType: j.jobType,
      category: j.category,
      skills: j.skills,
      experience: j.experience,
      currency: j.currency,
      salaryMin: j.salaryMin,
      salaryMax: j.salaryMax,
      postedDate,
      deadline,
      description: j.desc,
      responsibilities: [
        'Collaborate with cross-functional teams to deliver high-quality work',
        'Write clean, maintainable, and well-documented code/content',
        'Participate in regular team meetings and progress reviews',
        'Stay updated with industry best practices and trends',
      ],
      requirements: [
        `${j.experience} level experience in relevant field`,
        `Strong knowledge of ${j.skills.slice(0,2).join(' and ')}`,
        'Good communication skills in English and Urdu',
        'Ability to work independently and meet deadlines',
      ],
      applicantsCount: Math.floor(Math.random() * 40) + 3,
      featured: i < 4,
    }
  })

  setJobs(jobs)
}
