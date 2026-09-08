import { useState } from 'react'
import { skills } from '../data/portfolio'
import { BarChart3, Radar, Grid2X2 } from 'lucide-react'

const categoryColors = {
  'Programming Languages': 'cyan',
  'Frameworks & Libraries': 'violet',
  'Databases': 'cyan',
  'Cloud / DevOps': 'violet',
  'Developer Tools': 'cyan',
  'Core Competencies': 'violet',
}

const graphSkills = [
  { name: 'Python3', pct: 95 },
  { name: 'HTML5', pct: 92 },
  { name: 'SQL', pct: 90 },
  { name: 'JavaScript', pct: 92 },
  { name: 'TypeScript', pct: 87 },
  { name: 'C / C++', pct: 88 },
  { name: 'Scikit-Learn', pct: 91 },
  { name: 'NumPy / Pandas', pct: 94 },
  { name: 'Node.js', pct: 88 },
  { name: 'MySQL / PostgreSQL', pct: 92 },
  { name: 'Docker / Cloud', pct: 86 },
  { name: 'Analytical Thinking / DSA', pct: 95 }
]

const radarData = [
  { label: 'Languages', pct: 94 },
  { label: 'AI & ML', pct: 91 },
  { label: 'Problem Solving', pct: 96 },
  { label: 'Systems', pct: 90 },
  { label: 'Cloud & DevOps', pct: 88 },
  { label: 'Tools', pct: 93 }
]

const RadarChart = () => {
  const size = 300
  const center = size / 2
  const radius = 100
  
  // Calculate points
  const points = radarData.map((d, i) => {
    const angle = (Math.PI * 2 * i) / radarData.length - Math.PI / 2
    const x = center + radius * Math.cos(angle) * (d.pct / 100)
    const y = center + radius * Math.sin(angle) * (d.pct / 100)
    return `${x},${y}`
  }).join(' ')

  const labels = radarData.map((d, i) => {
    const angle = (Math.PI * 2 * i) / radarData.length - Math.PI / 2
    const x = center + (radius + 25) * Math.cos(angle)
    const y = center + (radius + 25) * Math.sin(angle)
    return { x, y, label: d.label }
  })

  return (
    <div className="flex justify-center items-center">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background hexagons */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((scale, i) => {
          const bgPoints = radarData.map((_, j) => {
            const angle = (Math.PI * 2 * j) / radarData.length - Math.PI / 2
            const x = center + radius * Math.cos(angle) * scale
            const y = center + radius * Math.sin(angle) * scale
            return `${x},${y}`
          }).join(' ')
          return <polygon key={i} points={bgPoints} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        })}

        {/* Axes */}
        {radarData.map((_, i) => {
          const angle = (Math.PI * 2 * i) / radarData.length - Math.PI / 2
          const x = center + radius * Math.cos(angle)
          const y = center + radius * Math.sin(angle)
          return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        })}

        {/* Data polygon */}
        <polygon points={points} fill="rgba(6,182,212,0.25)" stroke="#06B6D4" strokeWidth="2" />

        {/* Data points */}
        {radarData.map((d, i) => {
          const angle = (Math.PI * 2 * i) / radarData.length - Math.PI / 2
          const x = center + radius * Math.cos(angle) * (d.pct / 100)
          const y = center + radius * Math.sin(angle) * (d.pct / 100)
          return (
            <circle key={i} cx={x} cy={y} r="4" fill="#06B6D4" className="shadow-glow-cyan" />
          )
        })}

        {/* Labels */}
        {labels.map((d, i) => (
          <text key={i} x={d.x} y={d.y} fill="#94a3b8" fontSize="12" textAnchor="middle" dominantBaseline="middle" className="font-mono">
            {d.label}
          </text>
        ))}
      </svg>
    </div>
  )
}

export default function Skills() {
  const [activeView, setActiveView] = useState('bars')

  return (
    <section id="skills" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// skills</p>
          <h2 className="text-4xl md:text-5xl font-black mb-8">
            <span className="text-white">Tech </span>
            <span className="gradient-text">Arsenal</span>
          </h2>
          
          {/* Toggle Bar */}
          <div className="inline-flex p-1 bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
            {[
              { id: 'bars', label: 'Graph Bars', icon: <BarChart3 size={16} /> },
              { id: 'radar', label: 'Radar Chart', icon: <Radar size={16} /> },
              { id: 'cards', label: 'Cards', icon: <Grid2X2 size={16} /> }
            ].map(view => (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-2 px-4 py-2 sm:px-6 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeView === view.id
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/50 shadow-glow-cyan'
                    : 'text-slate-400 hover:text-white border border-transparent hover:bg-slate-700/50'
                }`}
              >
                {view.icon}
                <span className="hidden sm:block">{view.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[400px]">
          {activeView === 'bars' && (
            <div className="grid md:grid-cols-2 gap-6">
              {graphSkills.map(skill => (
                <div key={skill.name} className="glass p-4 rounded-xl">
                  <div className="flex justify-between items-end mb-2">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="text-cyan-400 font-mono text-sm drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">{skill.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeView === 'radar' && (
            <div className="grid md:grid-cols-2 gap-12 items-center glass p-8 rounded-2xl">
              <RadarChart />
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">Live Metric Engine</h3>
                <div className="space-y-4">
                  {radarData.map((d, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                      <div className="flex-1 font-mono text-sm text-slate-300">{d.label}</div>
                      <div className="font-black text-cyan-400">{d.pct}%</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'cards' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skillGroup, idx) => {
                const color = categoryColors[skillGroup.category] || 'cyan'
                const isCyan = color === 'cyan'
                return (
                  <div
                    key={skillGroup.category}
                    className="glass glow-border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    {/* Category label */}
                    <h3 className={`text-sm font-mono font-semibold mb-4 ${
                      isCyan ? 'text-cyan-400' : 'text-violet-400'
                    }`}>
                      {skillGroup.category}
                    </h3>

                    {/* Skill pills */}
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map(([name, pct]) => (
                        <span
                          key={name}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border
                            transition-all duration-200 hover:scale-105 cursor-default whitespace-nowrap ${
                            isCyan
                              ? 'border-cyan-500/30 text-slate-300 bg-cyan-500/5 hover:border-cyan-500/60 hover:bg-cyan-500/10'
                              : 'border-violet-500/30 text-slate-300 bg-violet-500/5 hover:border-violet-500/60 hover:bg-violet-500/10'
                          }`}
                        >
                          {/* Skill name */}
                          <span>{name}</span>

                          {/* Divider dot */}
                          <span className="opacity-30">•</span>

                          {/* Proficiency percentage */}
                          <span className={`font-semibold opacity-90 ${
                            isCyan ? 'text-cyan-400' : 'text-violet-400'
                          }`}>
                            {pct}%
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
