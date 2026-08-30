import { Mail, Phone, Github, Linkedin, Send, ExternalLink } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

const contactLinks = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rsatool125@gmail.com',
    href: 'mailto:rsatool125@gmail.com',
    color: 'cyan',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7973506318',
    href: 'tel:+917973506318',
    color: 'violet',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'subham-cse',
    href: 'https://github.com/subham-cse',
    color: 'cyan',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Subham Mallick',
    href: 'https://linkedin.com/in/subham-mallick-7b7217380',
    color: 'violet',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding content-layer">
      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// get in touch</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Let's </span>
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            I'm always open to exciting opportunities, collaborations, or just a great conversation about AI and tech.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contactLinks.map((link) => {
            const isCyan = link.color === 'cyan'
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`glass rounded-2xl p-5 border flex items-center gap-4 group transition-all duration-300 hover:scale-[1.02] ${
                  isCyan
                    ? 'border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-glow-cyan'
                    : 'border-violet-500/20 hover:border-violet-500/50 hover:shadow-glow-violet'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isCyan ? 'bg-cyan-500/15' : 'bg-violet-500/15'
                }`}>
                  <link.icon size={22} className={isCyan ? 'text-cyan-400' : 'text-violet-400'} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-mono">{link.label}</p>
                  <p className={`font-medium text-sm ${
                    isCyan ? 'text-cyan-300' : 'text-violet-300'
                  }`}>{link.value}</p>
                </div>
                <ExternalLink size={14} className="ml-auto text-slate-600 group-hover:text-slate-400 transition-colors" />
              </a>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105"
          >
            <Send size={18} />
            Send Me a Message
          </a>
        </div>
      </div>
    </section>
  )
}
