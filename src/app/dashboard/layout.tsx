"use client"

import { BrainCircuit, Home, LogOut, Settings, Upload, Video } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const links = [
    { href: "/dashboard", label: "Overview", icon: <Home className="w-4 h-4" /> },
    { href: "/dashboard/upload", label: "Upload / Record", icon: <Upload className="w-4 h-4" /> },
    { href: "/dashboard/meetings", label: "Meetings", icon: <Video className="w-4 h-4" /> },
    { href: "/dashboard/settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ]

  return (
    <div className="flex h-screen overflow-hidden bg-[#050505]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-white/[0.02] flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5 gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center">
            <BrainCircuit className="w-4 h-4 text-white" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight">MindMesh AI</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {links.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === link.href ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-colors">
            <LogOut className="w-4 h-4" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-16 border-b border-white/5 bg-white/[0.01] flex items-center px-8 backdrop-blur-sm sticky top-0 z-10">
          <h1 className="text-sm font-medium text-white/60">Dashboard</h1>
        </div>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
