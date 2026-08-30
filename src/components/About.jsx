import { Brain, Cpu, Database, Globe } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const stats = [
  { icon: Brain, label: 'CGPA', value: '9.78', color: 'cyan' },
  { icon: Cpu, label: 'Specialization', value: 'AI/ML', color: 'violet' },
  { icon: Database, label: 'Projects', value: '2+', color: 'cyan' },
  { icon: Globe, label: 'Location', value: 'Punjab, IN', color: 'violet' },
]

export default function About() {
  return (
    <section id="about" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// about me</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Who </span>
            <span className="gradient-text">I Am</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Bio */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm <span className="text-cyan-400 font-semibold">Subham Mallick</span>, a B.Tech Computer Science Engineering student specializing in{' '}
              <span className="text-violet-400 font-semibold">Artificial Intelligence & Machine Learning</span> at Lovely Professional University, with a CGPA of <span className="text-cyan-400 font-mono font-bold">9.78</span>.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I build intelligent systems that bridge the gap between data and meaningful insights — from NLP-powered resume analyzers to real-time AQI dashboards. My focus is on engineering clean, scalable pipelines and delivering impact through data.
            </p>
            <p className="text-slate-400 leading-relaxed">
              When I'm not coding, I'm exploring new ML architectures, contributing to open-source projects, and continuously refining my craft in both software development and AI engineering.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {['Machine Learning', 'NLP', 'Python', 'Data Engineering', 'Full Stack'].map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-mono border border-cyan-500/30 text-cyan-400 rounded-full bg-cyan-500/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`glass glow-border rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300 ${
                  stat.color === 'cyan' ? 'hover:border-cyan-500/50' : 'hover:border-violet-500/50'
                }`}
              >
                <stat.icon
                  size={28}
                  className={`mx-auto mb-3 ${stat.color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'}`}
                />
                <div className={`text-2xl font-black mb-1 ${
                  stat.color === 'cyan' ? 'text-cyan-400' : 'text-violet-400'
                }`}>
                  {stat.value}
                </div>
                <div className="text-slate-400 text-xs font-mono">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
