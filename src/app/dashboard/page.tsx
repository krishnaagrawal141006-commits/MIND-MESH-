"use client"

import { BrainCircuit, Clock, FileText, Upload, Video } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function DashboardPage() {
  const recentMeetings = [
    { id: 1, title: "Q3 Roadmap Planning", date: "Today, 10:00 AM", duration: "45m", score: 92 },
    { id: 2, title: "Design Sync: Landing Page", date: "Yesterday", duration: "30m", score: 85 },
    { id: 3, title: "Client Demo: Acme Corp", date: "Oct 12", duration: "60m", score: 78 },
  ]

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Welcome back, Alex</h1>
        <p className="text-white/60">Here's what happened while you were away.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card p-6 flex flex-col items-start gap-4 col-span-1 md:col-span-2 relative overflow-hidden group hover:border-brand-violet/50 transition-colors">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-violet/20 rounded-full blur-[40px] group-hover:bg-brand-violet/30 transition-colors" />
          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
            <Upload className="w-6 h-6 text-brand-violet" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">Process a new meeting</h3>
            <p className="text-sm text-white/60 mb-4">Upload an audio file or paste a transcript to generate insights.</p>
          </div>
          <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/90 transition-colors">
            Upload File
          </button>
        </div>

        <div className="glass-card p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-white/60">Weekly Clarity</h3>
            <BrainCircuit className="w-4 h-4 text-brand-cyan" />
          </div>
          <div className="flex-1 flex items-end">
            <span className="text-5xl font-heading font-bold">88<span className="text-xl text-white/40">/100</span></span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan w-[88%]" />
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-heading font-bold">Recent Meetings</h2>
          <Link href="/dashboard/meetings" className="text-sm text-brand-violet hover:underline">View all</Link>
        </div>
        <div className="glass-card divide-y divide-white/5">
          {recentMeetings.map((meeting) => (
            <Link key={meeting.id} href={`/meeting/${meeting.id}`} className="flex items-center justify-between p-4 hover:bg-white/[0.02] transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Video className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-medium">{meeting.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-white/50 mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {meeting.duration}</span>
                    <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {meeting.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <div className="text-xs text-white/50 mb-1">Clarity Score</div>
                  <div className="font-medium text-brand-cyan">{meeting.score}%</div>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-lg">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
