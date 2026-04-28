"use client"

import { useState } from "react"
import { Clock, Video, FileText, Search, BrainCircuit } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const meetings = [
  { id: 1, title: "Q3 Roadmap Planning", date: "Today, 10:00 AM", duration: "45m", score: 92, participants: 5, tags: ["Product", "Strategy"] },
  { id: 2, title: "Design Sync: Landing Page", date: "Yesterday", duration: "30m", score: 85, participants: 3, tags: ["Design"] },
  { id: 3, title: "Client Demo: Acme Corp", date: "Oct 12", duration: "60m", score: 78, participants: 8, tags: ["Sales", "Client"] },
  { id: 4, title: "Engineering Standup", date: "Oct 11", duration: "15m", score: 95, participants: 6, tags: ["Engineering"] },
  { id: 5, title: "Marketing Strategy Review", date: "Oct 10", duration: "50m", score: 70, participants: 4, tags: ["Marketing"] },
  { id: 6, title: "Investor Update Call", date: "Oct 8", duration: "40m", score: 88, participants: 3, tags: ["Finance", "Strategy"] },
]

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 90 ? "text-brand-cyan border-brand-cyan/30 bg-brand-cyan/10"
    : score >= 75 ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10"
    : "text-red-400 border-red-400/30 bg-red-400/10"
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${color}`}>
      {score}%
    </span>
  )
}

export default function MeetingsPage() {
  const [search, setSearch] = useState("")

  const filtered = meetings.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">All Meetings</h1>
          <p className="text-white/60">{meetings.length} meetings processed</p>
        </div>
        <Link
          href="/dashboard/upload"
          className="flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-xl font-medium hover:bg-white/90 transition-colors hover:scale-105 active:scale-95"
        >
          + New Meeting
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search meetings or tags..."
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white text-sm focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all placeholder-white/20"
        />
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Meetings", value: meetings.length, icon: <Video className="w-4 h-4 text-brand-violet" /> },
          { label: "Avg. Duration", value: "40m", icon: <Clock className="w-4 h-4 text-brand-cyan" /> },
          { label: "Avg. Clarity", value: "85%", icon: <BrainCircuit className="w-4 h-4 text-yellow-400" /> },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shrink-0">{stat.icon}</div>
            <div>
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs text-white/50">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Meetings List */}
      <div className="glass-card divide-y divide-white/5 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-white/40">
            <FileText className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p>No meetings found matching &ldquo;{search}&rdquo;</p>
          </div>
        ) : (
          filtered.map((meeting, i) => (
            <motion.div
              key={meeting.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/meeting/${meeting.id}`}
                className="flex items-center justify-between p-5 hover:bg-white/[0.03] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors shrink-0">
                    <Video className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-medium group-hover:text-white transition-colors">{meeting.title}</h3>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-xs text-white/40 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {meeting.duration}
                      </span>
                      <span className="text-xs text-white/40">{meeting.date}</span>
                      <span className="text-xs text-white/40">{meeting.participants} participants</span>
                      <div className="flex gap-1.5">
                        {meeting.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/50 border border-white/10">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <ScoreBadge score={meeting.score} />
                  <span className="text-white/20 group-hover:text-white/60 transition-colors text-lg">→</span>
                </div>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
