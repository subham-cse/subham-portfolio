import { BookOpen, Play, FolderOpen, GraduationCap, Mic } from 'lucide-react'
import { extracurricular } from '../data/portfolio'

export default function ExtraCurricular() {
  const data = extracurricular

  return (
    <section id="community" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// open source & community</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Extra</span>
            <span className="gradient-text">curricular</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative glass rounded-3xl p-8 md:p-10 border border-cyan-500/25 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden group">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl group-hover:bg-cyan-500/10 transition-all duration-700 pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl group-hover:bg-violet-500/10 transition-all duration-700 pointer-events-none" />

            <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                  <Mic size={30} className="text-cyan-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">Community Initiative</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">{data.title}</h3>
                  <p className="gradient-text text-lg font-bold mt-0.5">{data.subtitle}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <GraduationCap size={14} className="text-violet-400" />
                  <span>{data.affiliation}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/25">
                  <BookOpen size={13} className="text-violet-400" />
                  <span className="text-violet-300 text-xs font-mono font-semibold">{data.role}</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {data.points.map((point, i) => (
                <li key={i} className="flex gap-4 text-slate-300 leading-relaxed">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-b from-cyan-400 to-violet-400 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-700/60 mb-6" />

            <div className="flex flex-wrap gap-4">
              {data.links.map((link) => {
                const isCyan = link.color === 'cyan'
                const Icon = link.icon === 'youtube' ? Play : FolderOpen
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/btn flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                      isCyan
                        ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:shadow-glow-cyan'
                        : 'bg-gradient-to-r from-violet-600 to-violet-700 text-white hover:shadow-glow-violet'
                    }`}
                  >
                    <Icon size={16} className="group-hover/btn:scale-110 transition-transform duration-200" fill={link.icon === 'youtube' ? 'currentColor' : 'none'} />
                    {link.label}
                  </a>
                )
              })}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              {['14 Hours of Content', 'Open Access', 'Code Notebooks Included', 'Challenge Sets'].map((tag) => (
                <span key={tag} className="text-xs font-mono text-slate-400 border border-slate-700/60 px-3 py-1 rounded-full bg-slate-800/40">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
