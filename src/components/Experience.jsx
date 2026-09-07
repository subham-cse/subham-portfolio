import { CheckCircle2, Clock, Cpu, ExternalLink } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// internships & training</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Professional </span>
            <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500 via-violet-500 to-transparent hidden md:block" />

          <div className="space-y-10">
            {experience.map((exp, idx) => {
              const dotColor = idx === 0 ? 'border-cyan-400 bg-cyber-bg' : idx === 1 ? 'border-violet-400 bg-cyber-bg' : 'border-cyan-400 bg-cyber-bg'
              const dotInner = idx % 2 === 0 ? 'bg-cyan-400' : 'bg-violet-400'
              return (
                <div key={exp.id} className="relative md:pl-24 pl-0">
                  {/* Timeline dot */}
                  <div className={`absolute left-6 top-6 w-4 h-4 rounded-full border-2 ${dotColor} hidden md:flex items-center justify-center`}>
                    <div className={`w-2 h-2 rounded-full ${dotInner}`} />
                  </div>

                  <div className={`glass rounded-2xl p-6 md:p-8 border transition-all duration-300 ${
                    idx % 2 === 0
                      ? 'border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-glow-cyan'
                      : 'border-violet-500/20 hover:border-violet-500/50 hover:shadow-glow-violet'
                  }`}>
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <p className={`font-medium ${idx % 2 === 0 ? 'text-cyan-400' : 'text-violet-400'}`}>{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                          <Clock size={12} />
                          {exp.period}
                        </span>
                        {exp.certLink ? (
                          <a
                            href={exp.certLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono border cursor-pointer
                              hover:scale-105 transition-all duration-200 ${
                              idx % 2 === 0
                                ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20 hover:bg-cyan-500/20 hover:border-cyan-500/50'
                                : 'bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-violet-500/20 hover:border-violet-500/50'
                            }`}
                          >
                            <CheckCircle2 size={11} />
                            {exp.badge}
                            <ExternalLink size={10} className="ml-0.5 opacity-70" />
                          </a>
                        ) : (
                          <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono border ${
                            idx % 2 === 0
                              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                              : 'bg-violet-500/10 text-violet-400 border-violet-500/20'
                          }`}>
                            <CheckCircle2 size={11} />
                            {exp.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Core Focus */}
                    {exp.focus && (
                      <div className="flex items-center gap-2 mb-4">
                        <Cpu size={13} className="text-slate-500 flex-shrink-0" />
                        <p className="text-slate-500 text-xs font-mono italic">{exp.focus}</p>
                      </div>
                    )}

                    {/* Points */}
                    <ul className="space-y-3 mb-5">
                      {exp.points.map((point, i) => (
                        <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${idx % 2 === 0 ? 'bg-cyan-500' : 'bg-violet-500'}`} />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack badges */}
                    {exp.tech && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-700/50">
                        {exp.tech.map((t) => (
                          <span key={t} className={`px-2.5 py-1 text-xs font-mono rounded-md border ${
                            idx % 2 === 0
                              ? 'border-cyan-500/25 text-cyan-300 bg-cyan-500/5'
                              : 'border-violet-500/25 text-violet-300 bg-violet-500/5'
                          }`}>
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
