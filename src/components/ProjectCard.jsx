import { useRef, useState } from 'react'
import { Github, ExternalLink, Calendar, Tag } from 'lucide-react'

export default function ProjectCard({ project }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = ((y - centerY) / centerY) * -8
    const rotateY = ((x - centerX) / centerX) * 8
    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  const isCyan = project.color === 'cyan'

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${
          hovered ? 'scale(1.02)' : 'scale(1)'
        }`,
        transition: hovered
          ? 'transform 0.05s ease-out'
          : 'transform 0.5s ease-out',
      }}
      className={`glass rounded-2xl p-6 md:p-8 border transition-shadow duration-300 ${
        isCyan
          ? 'border-cyan-500/20 hover:shadow-glow-cyan'
          : 'border-violet-500/20 hover:shadow-glow-violet'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`w-2 h-2 rounded-full ${
                isCyan ? 'bg-cyan-400' : 'bg-violet-400'
              }`}
            />
            <span className={`text-xs font-mono ${
              isCyan ? 'text-cyan-400' : 'text-violet-400'
            }`}>
              Featured Project
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white">{project.title}</h3>
          <p className="text-slate-400 text-sm">{project.subtitle}</p>
        </div>
      </div>

      {/* Period */}
      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono mb-5">
        <Calendar size={12} />
        {project.period}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className={`px-2.5 py-1 text-xs font-mono rounded-md border ${
              isCyan
                ? 'border-cyan-500/25 text-cyan-300 bg-cyan-500/5'
                : 'border-violet-500/25 text-violet-300 bg-violet-500/5'
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Points */}
      <ul className="space-y-3 mb-6">
        {project.points.map((point, i) => (
          <li key={i} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              isCyan ? 'bg-cyan-500' : 'bg-violet-500'
            }`} />
            {point}
          </li>
        ))}
      </ul>

      {/* Links */}
      <div className="flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
              isCyan
                ? 'border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10'
                : 'border-violet-500/40 text-violet-400 hover:bg-violet-500/10'
            }`}
          >
            <Github size={15} />
            GitHub
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-violet-600 to-violet-700 text-white hover:from-violet-500 hover:to-violet-600 transition-all duration-200"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
