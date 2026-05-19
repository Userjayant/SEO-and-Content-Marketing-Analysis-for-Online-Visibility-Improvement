import { useState, useMemo } from 'react'
import { ArrowDown, ArrowUp, Minus, Search } from 'lucide-react'
import { keywords } from '../data/mockData'
export default function Keywords() {
  const [q,setQ] = useState('')
  const [intent,setIntent] = useState('All')
  const list = useMemo(()=> keywords.filter(k =>
    k.keyword.toLowerCase().includes(q.toLowerCase()) && (intent==='All'||k.intent===intent)
  ),[q,intent])
  return (
    <div className="space-y-4">
      <div className="card p-5">
        <h2 className="font-semibold mb-3">Keyword Research</h2>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2 flex-1 min-w-[220px]">
            <Search size={16} className="text-slate-400"/>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search keywords..." className="bg-transparent outline-none text-sm flex-1"/>
          </div>
          <select value={intent} onChange={e=>setIntent(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm">
            {['All','Informational','Commercial','Transactional'].map(o=><option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-400 text-xs uppercase">
            <tr className="border-b border-white/5">
              <th className="p-4">Keyword</th><th className="p-4">Position</th><th className="p-4">Volume</th><th className="p-4">Difficulty</th><th className="p-4">Intent</th><th className="p-4">Trend</th>
            </tr>
          </thead>
          <tbody>
            {list.map(k=>(
              <tr key={k.keyword} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4 font-medium">{k.keyword}</td>
                <td className="p-4">#{k.position}</td>
                <td className="p-4">{k.volume.toLocaleString()}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2"><div className="w-20 h-2 bg-white/10 rounded"><div className="h-2 rounded bg-gradient-to-r from-emerald-400 to-rose-400" style={{width:`${k.difficulty}%`}}/></div>{k.difficulty}</div>
                </td>
                <td className="p-4"><span className="chip">{k.intent}</span></td>
                <td className="p-4">{k.trend==='up'?<ArrowUp className="text-emerald-400" size={16}/>:k.trend==='down'?<ArrowDown className="text-rose-400" size={16}/>:<Minus className="text-slate-400" size={16}/>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
