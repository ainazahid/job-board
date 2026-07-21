import { Code2, Smartphone, Palette, PenTool, TrendingUp, FileSpreadsheet, Video, Layers, Globe, Share2 } from 'lucide-react'
import { CATEGORIES } from '../utils/jobHelpers'

const ICONS = {
  'Web Development': Code2,
  'Mobile App Development': Smartphone,
  'Graphic Design': Palette,
  'Content Writing & Copywriting': PenTool,
  'SEO & Digital Marketing': TrendingUp,
  'Data Entry & Virtual Assistant': FileSpreadsheet,
  'Video Editing': Video,
  'UI/UX Design': Layers,
  'WordPress Development': Globe,
  'Social Media Management': Share2,
}

export default function CategoryPills({ active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <button onClick={() => onSelect('All')} className={`pill ${active === 'All' ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'}`}>
        All Categories
      </button>
      {CATEGORIES.map(cat => {
        const Icon = ICONS[cat] || Code2
        return (
          <button key={cat} onClick={() => onSelect(cat)} className={`pill ${active === cat ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-300'}`}>
            <Icon size={12} className="mr-1.5" />{cat}
          </button>
        )
      })}
    </div>
  )
}
