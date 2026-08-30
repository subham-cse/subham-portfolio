import { useRef, useState, useEffect } from 'react'
import { ExternalLink, Trophy, Target, TrendingUp, Award, Loader2 } from 'lucide-react'

const LEETCODE_USERNAME = 'Subham_Mallick_100'
const PROFILE_URL = 'https://leetcode.com/u/Subham_Mallick_100/'

// Static fallback data
const FALLBACK = {
  totalSolved: 120,
  totalQuestions: 3500,
  easySolved: 55,
  totalEasy: 850,
  mediumSolved: 52,
  totalMedium: 1800,
  hardSolved: 13,
  totalHard: 850,
  acceptanceRate: 93.25,
  ranking: 285000,
  badges: [
    { name: 'Introduction to Pandas', icon: '🐼' },
    { name: 'Data Navigator', icon: '🧭' },
  ],
}

function DonutGauge({ solved, total, color }) {
  const radius = 52
  const stroke = 8
  const normalizedRadius = radius - stroke / 2
  const circumference = 2 * Math.PI * normalizedRadius
  const pct = total > 0 ? Math.min(solved / total, 1) : 0
  const strokeDashoffset = circumference - pct * circumference

  return (
    <svg width={radius * 2} height={radius * 2} className="-rotate-90">
      {/* Track */}
      <circle
        cx={radius}
        cy={radius}
        r={normalizedRadius}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth={stroke}
      />
      {/* Progress */}
      <circle
        cx={radius}
        cy={radius}
        r={normalizedRadius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        style={{ transition: 'stroke-dashoffset 1s ease-in-out', filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  )
}

function SkeletonCard() {
  return (
    <div className="glass rounded-2xl p-6 border border-cyan-500/20 animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20" />
          <div>
            <div className="w-32 h-4 rounded bg-slate-700 mb-2" />
            <div className="w-20 h-3 rounded bg-slate-800" />
          </div>
        </div>
        <div className="w-28 h-8 rounded-lg bg-slate-700" />
      </div>
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <div className="w-28 h-28 rounded-full bg-slate-700/50" />
        <div className="flex-1 space-y-3 w-full">
          <div className="w-full h-10 rounded-xl bg-slate-700/50" />
          <div className="w-full h-10 rounded-xl bg-slate-700/50" />
          <div className="w-full h-10 rounded-xl bg-slate-700/50" />
        </div>
      </div>
      <div className="mt-4 flex gap-3">
        <div className="w-24 h-6 rounded-full bg-slate-700" />
        <div className="w-24 h-6 rounded-full bg-slate-700" />
      </div>
    </div>
  )
}

export default function LeetCodeCard() {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function fetchStats() {
      try {
        // 1st: Our own Netlify serverless function (zero CORS, always fast when deployed)
        const res = await fetch('/api/leetcode', { signal: AbortSignal.timeout(8000) })
        if (!res.ok) throw new Error('Netlify function unavailable')
        const json = await res.json()
        if (cancelled) return
        if (json.error) throw new Error(json.error)
        setData({ ...json, badges: FALLBACK.badges })
      } catch {
        if (cancelled) return
        try {
          // 2nd: External proxy (works during local dev)
          const res = await fetch(
            `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`,
            { signal: AbortSignal.timeout(6000) }
          )
          if (!res.ok) throw new Error('Primary API failed')
          const json = await res.json()
          if (cancelled) return
          if (json.status === 'error') throw new Error('API error')
          setData({
            totalSolved: json.totalSolved ?? FALLBACK.totalSolved,
            totalQuestions: json.totalQuestions ?? FALLBACK.totalQuestions,
            easySolved: json.easySolved ?? FALLBACK.easySolved,
            totalEasy: json.totalEasy ?? FALLBACK.totalEasy,
            mediumSolved: json.mediumSolved ?? FALLBACK.mediumSolved,
            totalMedium: json.totalMedium ?? FALLBACK.totalMedium,
            hardSolved: json.hardSolved ?? FALLBACK.hardSolved,
            totalHard: json.totalHard ?? FALLBACK.totalHard,
            acceptanceRate: json.acceptanceRate ?? FALLBACK.acceptanceRate,
            ranking: json.ranking ?? FALLBACK.ranking,
            badges: FALLBACK.badges,
          })
        } catch {
          if (cancelled) return
          try {
            // 3rd: Secondary external proxy
            const res2 = await fetch(
              `https://alfa-leetcode-api.onrender.com/userProfile/${LEETCODE_USERNAME}`,
              { signal: AbortSignal.timeout(6000) }
            )
            if (!res2.ok) throw new Error('Secondary API failed')
            const json2 = await res2.json()
            if (cancelled) return
            setData({
              totalSolved: json2.totalSolved ?? FALLBACK.totalSolved,
              totalQuestions: json2.totalQuestions ?? FALLBACK.totalQuestions,
              easySolved: json2.easySolved ?? FALLBACK.easySolved,
              totalEasy: json2.totalEasy ?? FALLBACK.totalEasy,
              mediumSolved: json2.mediumSolved ?? FALLBACK.mediumSolved,
              totalMedium: json2.totalMedium ?? FALLBACK.totalMedium,
              hardSolved: json2.hardSolved ?? FALLBACK.hardSolved,
              totalHard: json2.totalHard ?? FALLBACK.totalHard,
              acceptanceRate: json2.acceptanceRate ?? FALLBACK.acceptanceRate,
              ranking: json2.ranking ?? FALLBACK.ranking,
              badges: FALLBACK.badges,
            })
          } catch {
            if (cancelled) return
            setData(FALLBACK)
            setUsingFallback(true)
          }
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchStats()
    return () => { cancelled = true }
  }, [])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setTilt({
      x: ((y - rect.height / 2) / rect.height) * -6,
      y: ((x - rect.width / 2) / rect.width) * 6,
    })
  }

  if (loading) return <SkeletonCard />

  const d = data
  const overallPct = d.totalQuestions > 0 ? ((d.totalSolved / d.totalQuestions) * 100).toFixed(1) : 0

  const tiers = [
    {
      label: 'Easy',
      solved: d.easySolved,
      total: d.totalEasy,
      color: '#10B981',
      shadow: 'shadow-[0_0_12px_rgba(16,185,129,0.4)]',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
    },
    {
      label: 'Medium',
      solved: d.mediumSolved,
      total: d.totalMedium,
      color: '#F59E0B',
      shadow: 'shadow-[0_0_12px_rgba(245,158,11,0.4)]',
      border: 'border-amber-500/30',
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
    },
    {
      label: 'Hard',
      solved: d.hardSolved,
      total: d.totalHard,
      color: '#EF4444',
      shadow: 'shadow-[0_0_12px_rgba(239,68,68,0.4)]',
      border: 'border-rose-500/30',
      bg: 'bg-rose-500/10',
      text: 'text-rose-400',
    },
  ]

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${
          hovered ? 'scale(1.01)' : 'scale(1)'
        }`,
        transition: hovered ? 'transform 0.05s ease-out' : 'transform 0.5s ease-out',
      }}
      className="glass rounded-2xl p-6 md:p-8 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-glow-cyan transition-shadow duration-300 relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          {/* LeetCode icon */}
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 flex items-center justify-center text-2xl">
            🧩
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-tight">LeetCode Analytics</h3>
            <p className="text-slate-500 text-xs font-mono">@{LEETCODE_USERNAME}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {usingFallback && (
            <span className="text-xs font-mono text-slate-500 border border-slate-700 px-2 py-0.5 rounded-full">cached data</span>
          )}
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:scale-105 transition-all duration-200"
          >
            <ExternalLink size={14} />
            View Profile
          </a>
        </div>
      </div>

      {/* Main stats grid */}
      <div className="flex flex-col md:flex-row gap-8 items-center mb-6">
        {/* Donut gauge */}
        <div className="relative flex-shrink-0">
          <DonutGauge solved={d.totalSolved} total={d.totalQuestions} color="#06B6D4" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">{d.totalSolved}</span>
            <span className="text-xs text-slate-500 font-mono">solved</span>
          </div>
        </div>

        {/* Right: summary + tiers */}
        <div className="flex-1 w-full space-y-3">
          {/* Overall progress */}
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="text-slate-400 font-mono">Total Solved</span>
            <span className="text-cyan-400 font-bold font-mono">{d.totalSolved} <span className="text-slate-500">/ {d.totalQuestions}</span></span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 mb-3">
            <div
              className="h-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
              style={{ width: `${overallPct}%`, transition: 'width 1s ease' }}
            />
          </div>

          {/* Tier rows */}
          {tiers.map((tier) => {
            const pct = tier.total > 0 ? ((tier.solved / tier.total) * 100).toFixed(0) : 0
            return (
              <div key={tier.label} className={`flex items-center justify-between px-4 py-2.5 rounded-xl border ${tier.border} ${tier.bg} ${tier.shadow}`}>
                <span className={`text-xs font-mono font-bold ${tier.text}`}>{tier.label}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1 rounded-full bg-slate-800">
                    <div
                      className="h-1 rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: tier.color, transition: 'width 1s ease', boxShadow: `0 0 6px ${tier.color}` }}
                    />
                  </div>
                  <span className="text-white font-bold text-sm w-8 text-right">{tier.solved}</span>
                  <span className="text-slate-500 text-xs font-mono">/{tier.total}</span>
                  <span className={`text-xs font-mono ${tier.text} w-10 text-right`}>{pct}%</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom meta row */}
      <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-700/60 mb-5">
        <div className="flex items-center gap-2">
          <Trophy size={14} className="text-amber-400" />
          <span className="text-slate-400 text-xs font-mono">Global Rank</span>
          <span className="text-white font-bold text-sm">#{d.ranking?.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Target size={14} className="text-cyan-400" />
          <span className="text-slate-400 text-xs font-mono">Acceptance</span>
          <span className="text-cyan-400 font-bold text-sm">{typeof d.acceptanceRate === 'number' ? d.acceptanceRate.toFixed(1) : d.acceptanceRate}%</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className="text-violet-400" />
          <span className="text-slate-400 text-xs font-mono">Completion</span>
          <span className="text-violet-400 font-bold text-sm">{overallPct}%</span>
        </div>
      </div>

      {/* Badges */}
      {d.badges && d.badges.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Award size={14} className="text-amber-400" />
            <span className="text-slate-400 text-xs font-mono uppercase tracking-wider">Badges Earned</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {d.badges.map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-amber-500/25 bg-amber-500/8 hover:border-amber-500/50 hover:scale-105 transition-all duration-200"
              >
                <span className="text-base">{badge.icon}</span>
                <span className="text-amber-300 text-xs font-mono">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
