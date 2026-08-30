import LeetCodeCard from './LeetCodeCard'

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding content-layer">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-3">// competitive programming</p>
          <h2 className="text-4xl md:text-5xl font-black">
            <span className="text-white">Achievements & </span>
            <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm">
            Real-time stats fetched live from LeetCode's public API — tracking consistency, domain breadth, and algorithmic depth.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <LeetCodeCard />
        </div>
      </div>
    </section>
  )
}
