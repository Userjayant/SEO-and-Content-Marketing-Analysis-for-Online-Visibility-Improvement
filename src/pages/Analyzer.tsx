import { useState } from 'react'
import { Sparkles, Download } from 'lucide-react'
import jsPDF from 'jspdf'

function score(text:string, kw:string){
  const words = text.trim().split(/\s+/).filter(Boolean)
  const wc = words.length
  const kwLower = kw.toLowerCase().trim()
  const occ = kwLower ? (text.toLowerCase().match(new RegExp(`\\b${kwLower.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`,'g'))||[]).length : 0
  const density = wc ? (occ/wc)*100 : 0
  const sentences = text.split(/[.!?]+/).filter(s=>s.trim().length>0)
  const avgSentence = sentences.length ? wc/sentences.length : 0
  const hasHeadings = /(^|\n)#{1,3}\s/.test(text) || /<h[1-3]/i.test(text)
  const readability = Math.max(0, 100 - Math.abs(avgSentence-18)*3)
  const densityScore = density>=0.5 && density<=2.5 ? 100 : Math.max(0,100-Math.abs(1.5-density)*30)
  const lengthScore = wc>=600 ? 100 : Math.round((wc/600)*100)
  const structureScore = hasHeadings ? 100 : 50
  const overall = Math.round((readability+densityScore+lengthScore+structureScore)/4)
  return { wc, occ, density:+density.toFixed(2), avgSentence:+avgSentence.toFixed(1), readability:Math.round(readability), densityScore:Math.round(densityScore), lengthScore, structureScore, overall, hasHeadings }
}

export default function Analyzer(){
  const [text,setText] = useState('')
  const [kw,setKw] = useState('')
  const [res,setRes] = useState<ReturnType<typeof score>|null>(null)

  const analyze = () => setRes(score(text,kw))

  const exportPdf = () => {
    if(!res) return
    const doc = new jsPDF()
    doc.setFontSize(18); doc.text('SEO Content Analysis Report', 14, 20)
    doc.setFontSize(11); doc.text(`Target keyword: ${kw||'(none)'}`, 14, 32)
    const rows = [
      ['Overall Score', res.overall+'/100'],
      ['Word Count', String(res.wc)],
      ['Keyword Occurrences', String(res.occ)],
      ['Keyword Density', res.density+'%'],
      ['Avg Sentence Length', String(res.avgSentence)],
      ['Readability', res.readability+'/100'],
      ['Density Score', res.densityScore+'/100'],
      ['Length Score', res.lengthScore+'/100'],
      ['Structure Score', res.structureScore+'/100'],
    ]
    let y = 44
    rows.forEach(([k,v])=>{ doc.text(`${k}: ${v}`,14,y); y+=8 })
    doc.save('seo-analysis.pdf')
  }

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-3"><Sparkles className="text-brand-300"/><h2 className="font-semibold">AI-style Content Analyzer</h2></div>
        <p className="text-xs text-slate-400 mb-4">Paste your article and target keyword. Runs entirely in the browser — no API required.</p>
        <input value={kw} onChange={e=>setKw(e.target.value)} placeholder="Target keyword (e.g. content marketing strategy)" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm mb-3 outline-none"/>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={10} placeholder="Paste your article content here..." className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm outline-none"/>
        <div className="flex gap-2 mt-3">
          <button onClick={analyze} className="btn-primary">Analyze Content</button>
          {res && <button onClick={exportPdf} className="btn-ghost"><Download size={16}/> Export PDF</button>}
        </div>
      </div>

      {res && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {l:'Overall',v:res.overall},{l:'Readability',v:res.readability},{l:'Density',v:res.densityScore},{l:'Structure',v:res.structureScore}
          ].map(s=>(
            <div key={s.l} className="card p-5">
              <div className="text-xs uppercase text-slate-400">{s.l}</div>
              <div className="text-3xl font-bold mt-2">{s.v}<span className="text-base text-slate-400">/100</span></div>
              <div className="mt-3 h-2 bg-white/10 rounded"><div className="h-2 rounded bg-gradient-to-r from-brand-500 to-purple-500" style={{width:`${s.v}%`}}/></div>
            </div>
          ))}
          <div className="card p-5 md:col-span-2 lg:col-span-4">
            <h3 className="font-semibold mb-2">Insights</h3>
            <ul className="text-sm text-slate-300 list-disc pl-5 space-y-1">
              <li>Word count: <b>{res.wc}</b> {res.wc<600 && '— aim for 600+ for better ranking potential.'}</li>
              <li>Keyword density: <b>{res.density}%</b> {(res.density<0.5||res.density>2.5)&&'— ideal range is 0.5%–2.5%.'}</li>
              <li>Average sentence length: <b>{res.avgSentence}</b> words {res.avgSentence>22 && '— consider shorter sentences for readability.'}</li>
              <li>Headings detected: <b>{res.hasHeadings?'Yes':'No'}</b> {!res.hasHeadings && '— add H1/H2/H3 (markdown # or HTML) to improve structure.'}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
