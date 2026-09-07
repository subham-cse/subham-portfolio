import { skills } from '../data/portfolio'

const categoryColors = {
  'Programming Languages': 'cyan',
  'Frameworks & Libraries': 'violet',
  'Databases': 'cyan',
  'Cloud / DevOps': 'violet',
  'Developer Tools': 'cyan',
  'Core Competencies': 'violet',
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// skills</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Tech </span>
            <span className="gradient-text">Arsenal</span>
          </h2>
        </div>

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
      </div>
    </section>
  )
}
