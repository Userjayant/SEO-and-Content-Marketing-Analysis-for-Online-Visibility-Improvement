import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, CartesianGrid } from 'recharts'
import { TrendingUp, Eye, MousePointerClick, Target } from 'lucide-react'
import StatCard from '../components/StatCard'
import { trafficTrend, channelMix } from '../data/mockData'

const COLORS = ['#3b6fff','#7c3aed','#06b6d4','#10b981','#f59e0b']

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Organic Sessions" value="138,420" delta="+24.6%" icon={<TrendingUp size={18}/>}/>
        <StatCard label="Avg. Position" value="6.4" delta="+1.2" icon={<Target size={18}/>}/>
        <StatCard label="Impressions" value="2.41M" delta="+18.3%" icon={<Eye size={18}/>}/>
        <StatCard label="CTR" value="4.82%" delta="+0.4%" icon={<MousePointerClick size={18}/>}/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">Traffic Growth</h3>
              <p className="text-xs text-slate-400">Organic vs Paid vs Social (last 8 months)</p>
            </div>
            <span className="chip text-emerald-300">+187% YoY</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficTrend}>
              <defs>
                <linearGradient id="o" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#3b6fff" stopOpacity={0.6}/><stop offset="100%" stopColor="#3b6fff" stopOpacity={0}/></linearGradient>
                <linearGradient id="p" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7c3aed" stopOpacity={0.6}/><stop offset="100%" stopColor="#7c3aed" stopOpacity={0}/></linearGradient>
                <linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#06b6d4" stopOpacity={0.6}/><stop offset="100%" stopColor="#06b6d4" stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10"/>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12}/>
              <YAxis stroke="#94a3b8" fontSize={12}/>
              <Tooltip contentStyle={{background:'#111a33',border:'1px solid #ffffff20',borderRadius:8}}/>
              <Area type="monotone" dataKey="organic" stroke="#3b6fff" fill="url(#o)" />
              <Area type="monotone" dataKey="paid" stroke="#7c3aed" fill="url(#p)" />
              <Area type="monotone" dataKey="social" stroke="#06b6d4" fill="url(#s)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold mb-1">Channel Mix</h3>
          <p className="text-xs text-slate-400 mb-2">Share of total visits</p>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={channelMix} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={3}>
                {channelMix.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>) }
              </Pie>
              <Legend wrapperStyle={{fontSize:12,color:'#cbd5e1'}}/>
              <Tooltip contentStyle={{background:'#111a33',border:'1px solid #ffffff20',borderRadius:8}}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold mb-3">Recommendations</h3>
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-slate-300">
          <li className="p-3 rounded-lg bg-white/5 border border-white/10">Publish 2 long-form pillar pages targeting "content marketing strategy" cluster.</li>
          <li className="p-3 rounded-lg bg-white/5 border border-white/10">Fix 14 broken internal links to recover ~6% crawl budget.</li>
          <li className="p-3 rounded-lg bg-white/5 border border-white/10">Optimize meta descriptions on 23 pages with CTR &lt; 2%.</li>
          <li className="p-3 rounded-lg bg-white/5 border border-white/10">Add FAQ schema to top 10 blog posts to win SERP features.</li>
        </ul>
      </div>
    </div>
  )
}
