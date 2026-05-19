import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { contentPerformance } from '../data/mockData'
export default function Content() {
  const chart = contentPerformance.map(c => ({name: c.title.slice(0,22)+'…', views: c.views, conversions: c.conversions}))
  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h2 className="font-semibold mb-1">Content Performance</h2>
        <p className="text-xs text-slate-400 mb-4">Top performing articles in the last 30 days</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chart}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10"/>
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11}/>
            <YAxis stroke="#94a3b8" fontSize={12}/>
            <Tooltip contentStyle={{background:'#111a33',border:'1px solid #ffffff20',borderRadius:8}}/>
            <Bar dataKey="views" fill="#3b6fff" radius={[6,6,0,0]}/>
            <Bar dataKey="conversions" fill="#7c3aed" radius={[6,6,0,0]}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {contentPerformance.map(c=>(
          <div key={c.title} className="card p-5">
            <h3 className="font-semibold mb-2">{c.title}</h3>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div><div className="text-lg font-bold text-brand-300">{(c.views/1000).toFixed(1)}K</div><div className="text-slate-400">Views</div></div>
              <div><div className="text-lg font-bold text-brand-300">{c.avgTime}</div><div className="text-slate-400">Avg Time</div></div>
              <div><div className="text-lg font-bold text-brand-300">{c.shares}</div><div className="text-slate-400">Shares</div></div>
              <div><div className="text-lg font-bold text-brand-300">{c.conversions}</div><div className="text-slate-400">Conv.</div></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
