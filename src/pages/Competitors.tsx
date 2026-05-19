import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { competitors } from '../data/mockData'

export default function Competitors() {
  const radar = ['authority','keywords','traffic','overlap'].map(metric => {
    const row: any = { metric }
    competitors.forEach(c => { row[c.name] = metric==='keywords' ? c.keywords/200 : metric==='traffic' ? c.traffic/3000 : (c as any)[metric] })
    return row
  })
  const colors = ['#3b6fff','#7c3aed','#06b6d4','#f59e0b']
  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h2 className="font-semibold mb-1">Competitor Benchmarking</h2>
        <p className="text-xs text-slate-400 mb-4">Domain authority, keyword footprint, organic traffic and overlap</p>
        <ResponsiveContainer width="100%" height={340}>
          <RadarChart data={radar}>
            <PolarGrid stroke="#ffffff20"/>
            <PolarAngleAxis dataKey="metric" stroke="#cbd5e1"/>
            <PolarRadiusAxis stroke="#94a3b8"/>
            {competitors.map((c,i)=>(<Radar key={c.name} name={c.name} dataKey={c.name} stroke={colors[i]} fill={colors[i]} fillOpacity={0.25}/>))}
            <Legend wrapperStyle={{color:'#cbd5e1'}}/>
            <Tooltip contentStyle={{background:'#111a33',border:'1px solid #ffffff20',borderRadius:8}}/>
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {competitors.map(c=>(
          <div key={c.name} className="card p-5">
            <div className="text-sm font-semibold mb-2">{c.name}</div>
            <div className="space-y-1 text-xs text-slate-300">
              <div className="flex justify-between"><span>Authority</span><span className="font-semibold text-slate-100">{c.authority}</span></div>
              <div className="flex justify-between"><span>Keywords</span><span className="font-semibold text-slate-100">{c.keywords.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Traffic</span><span className="font-semibold text-slate-100">{(c.traffic/1000).toFixed(0)}K</span></div>
              <div className="flex justify-between"><span>Overlap</span><span className="font-semibold text-slate-100">{c.overlap}%</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
