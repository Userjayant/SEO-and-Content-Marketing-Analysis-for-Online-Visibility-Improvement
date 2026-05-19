import { Routes, Route, NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Search, FileText, Users, Gauge, Sparkles, Github } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Keywords from './pages/Keywords'
import Content from './pages/Content'
import Competitors from './pages/Competitors'
import Audit from './pages/Audit'
import Analyzer from './pages/Analyzer'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/keywords', label: 'Keywords', icon: Search },
  { to: '/content', label: 'Content', icon: FileText },
  { to: '/competitors', label: 'Competitors', icon: Users },
  { to: '/audit', label: 'Site Audit', icon: Gauge },
  { to: '/analyzer', label: 'AI Analyzer', icon: Sparkles },
]

export default function App() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 hidden md:flex flex-col border-r border-white/5 bg-ink-800/40 backdrop-blur p-5">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-500 grid place-items-center font-bold">S</div>
          <div>
            <div className="font-bold leading-tight">SEO Insight Pro</div>
            <div className="text-xs text-slate-400">Visibility Suite</div>
          </div>
        </Link>
        <nav className="flex flex-col gap-1">
          {nav.map(({to,label,icon:Icon}) => (
            <NavLink key={to} to={to} end={to==='/'}
              className={({isActive}) => `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${isActive ? 'bg-brand-600/20 text-brand-100 border border-brand-500/30' : 'text-slate-300 hover:bg-white/5'}`}>
              <Icon size={18}/> {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto card p-4 text-xs text-slate-300">
          <div className="font-semibold mb-1 text-slate-100">Pro Tip</div>
          Focus on long-tail keywords with intent match for the fastest visibility gains.
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-10 backdrop-blur bg-ink-900/70 border-b border-white/5">
          <div className="flex items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-lg font-semibold">SEO & Content Marketing Analysis</h1>
              <p className="text-xs text-slate-400">Online Visibility Improvement Dashboard</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="chip">● Live demo data</span>
              <a className="btn-ghost" href="https://github.com" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
            </div>
          </div>
        </header>
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard/>} />
            <Route path="/keywords" element={<Keywords/>} />
            <Route path="/content" element={<Content/>} />
            <Route path="/competitors" element={<Competitors/>} />
            <Route path="/audit" element={<Audit/>} />
            <Route path="/analyzer" element={<Analyzer/>} />
          </Routes>
        </div>
      </main>
    </div>
  )
}
