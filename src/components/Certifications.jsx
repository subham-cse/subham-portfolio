import { Award, Cloud, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolio'

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// credentials</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Certifi</span>
            <span className="gradient-text">cations</span>
          </h2>
          <p className="text-slate-400 mt-3 text-sm font-mono">{certifications.length} verified credentials</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certifications.map((cert) => {
            const isAmber = cert.color === 'amber'
            const isCyan = cert.color === 'cyan'
            const isCloud = cert.icon === 'cloud'

            return (
              <div
                key={cert.id}
                className={`glass rounded-2xl p-6 border transition-all duration-300 hover:scale-105 flex flex-col ${
                  isAmber
                    ? 'border-amber-500/25 hover:border-amber-400/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]'
                    : isCyan
                    ? 'border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-glow-cyan'
                    : 'border-violet-500/20 hover:border-violet-500/50 hover:shadow-glow-violet'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  isAmber ? 'bg-amber-500/15' : isCyan ? 'bg-cyan-500/15' : 'bg-violet-500/15'
                }`}>
                  {isCloud ? (
                    <Cloud size={24} className={isAmber ? 'text-amber-400' : isCyan ? 'text-cyan-400' : 'text-violet-400'} />
                  ) : (
                    <Award size={24} className={isAmber ? 'text-amber-400' : isCyan ? 'text-cyan-400' : 'text-violet-400'} />
                  )}
                </div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{cert.title}</h3>
                <p className={`text-xs font-mono mb-1 ${
                  isAmber ? 'text-amber-400' : isCyan ? 'text-cyan-400' : 'text-violet-400'
                }`}>{cert.issuer}</p>
                <p className="text-slate-500 text-xs mb-3">{cert.platform}</p>
                {cert.date && <span className="text-xs font-mono text-slate-500 mb-3">{cert.date}</span>}

                {/* Single View Certificate link */}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer border transition-all duration-200 ${
                      isAmber
                        ? 'border-amber-500/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 hover:border-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                        : isCyan
                        ? 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-500/60 hover:shadow-glow-cyan'
                        : 'border-violet-500/30 text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 hover:border-violet-500/60 hover:shadow-glow-violet'
                    }`}
                  >
                    <ExternalLink size={12} />
                    View Certificate
                  </a>
                )}

                {/* Dual verification links (e.g., multi-part credentials) */}
                {cert.links && cert.links.length > 0 && (
                  <div className="mt-auto flex items-center gap-2">
                    {cert.links.map((sublink) => (
                      <a
                        key={sublink.label}
                        href={sublink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer border transition-all duration-200 ${
                          isCyan
                            ? 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-500/60 hover:shadow-glow-cyan'
                            : 'border-violet-500/30 text-violet-300 bg-violet-500/10 hover:bg-violet-500/20 hover:border-violet-500/60 hover:shadow-glow-violet'
                        }`}
                      >
                        <ExternalLink size={11} />
                        {sublink.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

