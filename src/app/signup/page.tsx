"use client"

import { useState } from "react"
import { BrainCircuit } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement actual Firebase Auth here
    console.log("Mock Signup with", email, password)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-violet/20 rounded-full blur-[100px] -z-10 opacity-50" />
      
      <div className="glass-card w-full max-w-md p-8 relative">
        <Link href="/" className="absolute top-6 left-6 text-white/40 hover:text-white transition-colors">
          ← Back
        </Link>
        <div className="flex justify-center mb-8 mt-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-violet/20">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-heading font-bold mb-2">Create your account</h1>
          <p className="text-white/60 text-sm">Join MindMesh AI to unlock conversational clarity</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1.5">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all placeholder-white/20"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/80 mb-1.5">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all placeholder-white/20"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="w-full bg-white text-black font-medium py-2.5 rounded-lg hover:bg-white/90 transition-colors mt-6 shadow-xl shadow-white/10">
            Sign up
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-white/60">
          Already have an account? <Link href="/login" className="text-white hover:underline font-medium">Log in</Link>
        </div>
      </div>
    </div>
  )
}
