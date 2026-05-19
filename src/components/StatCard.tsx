import { ReactNode } from 'react'
import { motion } from 'framer-motion'
export default function StatCard({label,value,delta,icon}:{label:string;value:string;delta?:string;icon?:ReactNode}) {
  const positive = delta?.startsWith('+')
  return (
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="card p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider text-slate-400">{label}</span>
        <span className="text-brand-300">{icon}</span>
      </div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      {delta && <div className={`text-xs mt-1 ${positive?'text-emerald-400':'text-rose-400'}`}>{delta} vs last month</div>}
    </motion.div>
  )
}
