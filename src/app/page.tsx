"use client"

import { motion } from "framer-motion"
import { ArrowRight, BrainCircuit, CheckCircle2, Mic, Play, Zap } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">MindMesh AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/signup" className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-white/90 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-32 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-violet/20 rounded-full blur-[120px] -z-10 opacity-50 animate-pulse-glow" />
          
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              MindMesh AI 2.0 is now live
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight"
            >
              Turn conversations into <br />
              <span className="neon-text">absolute clarity.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
            >
              Record meetings, upload audio, and let AI instantly generate summaries, mind maps, and actionable tasks. Never lose track of a brilliant idea again.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link href="/signup" className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
                Start for free <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="flex items-center gap-2 glass px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors">
                <Play className="w-4 h-4" /> Watch Demo
              </button>
            </motion.div>
          </div>

          {/* Animated Dashboard Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-20 relative mx-auto max-w-5xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
            <div className="glass-card rounded-2xl overflow-hidden border border-white/10 bg-black/40 p-2">
              <div className="rounded-xl overflow-hidden border border-white/5 bg-[#0a0a0a] relative aspect-[16/9]">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-luminosity" />
                
                {/* Mock UI Elements overlaying */}
                <div className="absolute inset-4 grid grid-cols-3 gap-4">
                  <div className="col-span-1 space-y-4">
                    <div className="glass-card p-4 h-32 flex flex-col justify-center">
                      <div className="w-8 h-8 rounded bg-brand-violet/20 flex items-center justify-center mb-2">
                        <Mic className="w-4 h-4 text-brand-violet" />
                      </div>
                      <div className="h-2 w-24 bg-white/10 rounded" />
                      <div className="h-2 w-16 bg-white/10 rounded mt-2" />
                    </div>
                    <div className="glass-card p-4 flex-1">
                       <div className="h-3 w-32 bg-white/10 rounded mb-4" />
                       <div className="space-y-2">
                         {[1,2,3,4].map(i => (
                           <div key={i} className="h-8 w-full bg-white/5 rounded flex items-center px-2 gap-2">
                             <div className="w-4 h-4 rounded-full bg-white/10" />
                             <div className="h-2 w-20 bg-white/10 rounded" />
                           </div>
                         ))}
                       </div>
                    </div>
                  </div>
                  <div className="col-span-2 glass-card p-4 relative overflow-hidden">
                    {/* Abstract Mindmap Mock */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-24 h-12 rounded-full border border-brand-cyan/50 bg-brand-cyan/10 flex items-center justify-center relative">
                        <span className="text-xs text-brand-cyan font-medium">Core Idea</span>
                        {/* Connecting lines */}
                        <div className="absolute top-1/2 -right-16 w-16 h-px bg-white/20" />
                        <div className="absolute top-1/2 -left-16 w-16 h-px bg-white/20" />
                        <div className="absolute -top-12 left-1/2 w-px h-12 bg-white/20" />
                      </div>
                      {/* Subnodes */}
                      <div className="absolute top-1/2 -right-32 -translate-y-1/2 w-16 h-8 rounded-full border border-white/20 bg-white/5" />
                      <div className="absolute top-1/2 -left-32 -translate-y-1/2 w-16 h-8 rounded-full border border-white/20 bg-white/5" />
                      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-16 h-8 rounded-full border border-brand-violet/50 bg-brand-violet/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Everything you need to stay aligned</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Upload any meeting, and we&apos;ll extract the exact information you need to move forward.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: "Instant Summaries",
                description: "Get the gist of a 60-minute meeting in 3 bullet points."
              },
              {
                icon: <BrainCircuit className="w-6 h-6 text-brand-violet" />,
                title: "Visual Mind Maps",
                description: "Watch complex discussions turn into beautifully structured visual graphs."
              },
              {
                icon: <CheckCircle2 className="w-6 h-6 text-brand-cyan" />,
                title: "Actionable Tasks",
                description: "AI auto-extracts action items and assigns them to the right team members."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-white/60">Start for free, upgrade when you need more power.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass-card p-8 border-white/5 relative overflow-hidden">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-white/50">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["5 meetings per month", "Standard AI summaries", "Basic mind maps", "7-day history"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70">
                    <CheckCircle2 className="w-5 h-5 text-brand-cyan" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block w-full py-3 px-4 rounded-xl text-center font-medium border border-white/20 hover:bg-white/5 transition-colors">
                Get Started
              </Link>
            </div>

            <div className="glass-card p-8 border-brand-violet/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-violet text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                POPULAR
              </div>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-violet/20 blur-[50px] rounded-full" />
              
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-white/50">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                {["Unlimited meetings", "Advanced AI models", "Interactive exportable mind maps", "Unlimited history", "Priority support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70">
                    <CheckCircle2 className="w-5 h-5 text-brand-violet" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block w-full py-3 px-4 rounded-xl text-center font-medium bg-white text-black hover:bg-white/90 transition-colors">
                Upgrade to Pro
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-brand-violet" />
            <span className="font-heading font-bold text-lg">MindMesh AI</span>
          </div>
          <p className="text-white/50 text-sm">© 2026 MindMesh AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
