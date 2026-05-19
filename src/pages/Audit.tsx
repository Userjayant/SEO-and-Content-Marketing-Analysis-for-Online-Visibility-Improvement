import { auditChecks } from '../data/mockData'
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react'
export default function Audit() {
  const overall = Math.round(auditChecks.reduce((a,c)=>a+c.score,0)/auditChecks.length)
  return (
    <div className="space-y-6">
      <div className="card p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="42" stroke="#ffffff15" strokeWidth="10" fill="none"/>
            <circle cx="50" cy="50" r="42" stroke="url(#grad)" strokeWidth="10" fill="none" strokeDasharray={`${overall*2.64} 264`} strokeLinecap="round"/>
            <defs><linearGradient id="grad"><stop offset="0" stopColor="#3b6fff"/><stop offset="1" stopColor="#7c3aed"/></linearGradient></defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center"><div className="text-center"><div className="text-3xl font-bold">{overall}</div><div className="text-xs text-slate-400">Health</div></div></div>
        </div>
        <div>
          <h2 className="font-semibold text-lg">Technical SEO Health Score</h2>
          <p className="text-sm text-slate-400 max-w-xl mt-1">A composite score across crawlability, performance, content quality and structured data. Address red items first for the biggest visibility lift.</p>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {auditChecks.map(c=>{
          const Icon = c.status==='good'?CheckCircle2:c.status==='warn'?AlertTriangle:XCircle
          const color = c.status==='good'?'text-emerald-400':c.status==='warn'?'text-amber-400':'text-rose-400'
          return (
            <div key={c.name} className="card p-4">
              <div className="flex items-center justify-between"><span className="text-sm">{c.name}</span><Icon className={color} size={18}/></div>
              <div className="mt-3 text-2xl font-bold">{c.score}</div>
              <div className="mt-2 h-2 bg-white/10 rounded"><div className={`h-2 rounded ${c.status==='good'?'bg-emerald-400':c.status==='warn'?'bg-amber-400':'bg-rose-400'}`} style={{width:`${c.score}%`}}/></div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
