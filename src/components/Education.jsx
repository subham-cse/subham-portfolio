import { GraduationCap, Calendar, Star } from 'lucide-react'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// academic background</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Edu</span>
            <span className="gradient-text">cation</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, idx) => (
            <div
              key={edu.id}
              className={`glass rounded-2xl p-6 md:p-8 border transition-all duration-300 hover:scale-[1.01] ${
                edu.current
                  ? 'border-cyan-500/40 shadow-glow-cyan'
                  : 'border-slate-700/50 hover:border-cyan-500/30'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    edu.current ? 'bg-cyan-500/15' : 'bg-slate-700/50'
                  }`}>
                    <GraduationCap size={24} className={edu.current ? 'text-cyan-400' : 'text-slate-400'} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-white font-bold text-lg">{edu.degree}</h3>
                      {edu.current && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-mono">Current</span>
                      )}
                    </div>
                    <p className={`font-medium ${
                      edu.current ? 'text-cyan-400' : 'text-slate-400'
                    }`}>{edu.institution}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-1.5 text-sm font-bold">
                    <Star size={14} className="text-yellow-400" />
                    <span className={edu.current ? 'text-cyan-400' : 'text-slate-300'}>{edu.score}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs font-mono">
                    <Calendar size={11} />
                    {edu.period}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
