import { useEffect, useRef, useState } from 'react'
import { Github, Linkedin, Mail, Phone, MapPin, Download, ArrowDown, ExternalLink } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { useMousePosition } from '../hooks/useMousePosition'

const titles = [
  'AI/ML Engineer',
  'Software Developer',
  'Intelligent Systems Builder',
  'Python Developer',
]

export default function Hero() {
  const mousePosition = useMousePosition()
  const [titleIndex, setTitleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  // Typewriter effect
  useEffect(() => {
    const currentTitle = titles[titleIndex]
    let timeout
    if (!isDeleting && charIndex < currentTitle.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80)
      setDisplayed(currentTitle.slice(0, charIndex + 1))
    } else if (!isDeleting && charIndex === currentTitle.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40)
      setDisplayed(currentTitle.slice(0, charIndex - 1))
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setTitleIndex((i) => (i + 1) % titles.length)
    }
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, titleIndex])

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center pt-20">
        {/* Left — Text */}
        <div className="flex flex-col gap-6 z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-mono w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Available for Opportunities
          </div>

          {/* Name */}
          <div>
            <p className="text-slate-400 text-sm font-mono mb-2 tracking-widest uppercase">Hello, I'm</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-none">
              <span className="text-white">Subham</span>
              <br />
              <span className="gradient-text">Mallick</span>
            </h1>
          </div>

          {/* Typewriter */}
          <div className="h-10 flex items-center">
            <span className="text-xl md:text-2xl font-mono text-cyan-400">
              {displayed}
              <span className="animate-pulse">|</span>
            </span>
          </div>

          {/* Info row */}
          <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-cyan-400" />
              {personalInfo.location}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400 font-mono font-bold">GPA</span>
              {personalInfo.cgpa} · {personalInfo.university}
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToProjects}
              className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-glow-cyan transition-all duration-300 hover:scale-105"
            >
              Explore Projects
              <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <a
              href={personalInfo.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-6 py-3 border border-violet-500/50 text-violet-300 font-semibold rounded-xl hover:bg-violet-500/10 hover:shadow-glow-violet transition-all duration-300 hover:scale-105"
            >
              <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-2">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-slate-700 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 rounded-lg border border-slate-700 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg border border-slate-700 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200">
              <Mail size={18} />
            </a>
            <a href={`tel:${personalInfo.phone}`}
              className="p-2.5 rounded-lg border border-slate-700 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200">
              <Phone size={18} />
            </a>
            <span className="text-slate-600 text-xs font-mono ml-2 hidden sm:block">{personalInfo.email}</span>
          </div>
        </div>

        {/* Right — Portrait Photo */}
        <div className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center">
          
          {/* Framed Image Container */}
          <div className="relative inline-block rounded-3xl border-2 border-cyan-500/30 shadow-glow-cyan bg-cyber-surface/40 backdrop-blur-md p-1.5 group overflow-hidden">
            
            {/* Inner Glows */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/30 transition-all duration-700" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-violet-500/30 transition-all duration-700" />
            
            {/* Portrait Image */}
            <img 
              src="/Profile.jpg" 
              alt="Subham Mallick Portrait" 
              className="relative z-10 block max-h-[460px] w-auto h-auto rounded-2xl object-contain filter drop-shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
            />
            
            {/* Glass reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </div>

          {/* Floating stat cards */}
          <div className="absolute top-12 md:top-8 right-2 md:-right-4 glass glow-border rounded-xl px-4 py-3 text-center z-20 hover:scale-105 transition-transform duration-300">
            <div className="text-2xl font-black gradient-text">9.78</div>
            <div className="text-xs text-slate-400 font-mono">CGPA</div>
          </div>
          <div className="absolute bottom-24 md:bottom-16 left-2 md:-left-4 glass glow-border rounded-xl px-4 py-3 text-center z-20 hover:scale-105 transition-transform duration-300">
            <div className="text-2xl font-black gradient-text">2+</div>
            <div className="text-xs text-slate-400 font-mono">Projects</div>
          </div>
          <div className="absolute bottom-10 md:bottom-8 right-6 md:right-4 glass glow-border rounded-xl px-4 py-3 text-center z-20 hover:scale-105 transition-transform duration-300">
            <div className="text-2xl font-black gradient-text">AI/ML</div>
            <div className="text-xs text-slate-400 font-mono">Specialist</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs">
        <span className="font-mono">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </div>
    </section>
  )
}
