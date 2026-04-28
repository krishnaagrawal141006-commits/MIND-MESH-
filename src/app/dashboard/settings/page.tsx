"use client"

import { useState } from "react"
import { User, Bell, Shield, Palette, CreditCard, ChevronRight, Check } from "lucide-react"
import { motion } from "framer-motion"

type Tab = "profile" | "notifications" | "security" | "appearance" | "billing"

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { id: "security", label: "Security", icon: <Shield className="w-4 h-4" /> },
  { id: "appearance", label: "Appearance", icon: <Palette className="w-4 h-4" /> },
  { id: "billing", label: "Billing", icon: <CreditCard className="w-4 h-4" /> },
]

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${enabled ? "bg-brand-violet" : "bg-white/10"}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${enabled ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  )
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile")
  const [saved, setSaved] = useState(false)
  const [notifs, setNotifs] = useState({ email: true, push: false, weekly: true, mentions: true })
  const [profile, setProfile] = useState({ name: "Alex Johnson", email: "alex@example.com", company: "Acme Corp", role: "Product Manager" })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Settings</h1>
        <p className="text-white/60">Manage your account preferences.</p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Tabs */}
        <aside className="w-52 shrink-0 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                activeTab === tab.id ? "bg-white/10 text-white" : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1">
          <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2 }}>

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="glass-card p-6 space-y-6">
                <h2 className="font-bold text-lg border-b border-white/10 pb-4">Profile Information</h2>
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center text-2xl font-bold shrink-0">
                    {profile.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{profile.name}</p>
                    <p className="text-sm text-white/50">{profile.email}</p>
                    <button className="text-xs text-brand-violet hover:underline mt-1">Change avatar</button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Full Name", key: "name" as keyof typeof profile },
                    { label: "Email", key: "email" as keyof typeof profile },
                    { label: "Company", key: "company" as keyof typeof profile },
                    { label: "Role", key: "role" as keyof typeof profile },
                  ].map(({ label, key }) => (
                    <div key={key}>
                      <label className="block text-xs font-medium text-white/60 mb-1.5">{label}</label>
                      <input
                        value={profile[key]}
                        onChange={(e) => setProfile(p => ({ ...p, [key]: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50 focus:ring-1 focus:ring-brand-violet/50 transition-all"
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-white/90 transition-colors"
                >
                  {saved ? <><Check className="w-4 h-4 text-green-600" /> Saved!</> : "Save Changes"}
                </button>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="glass-card p-6 space-y-6">
                <h2 className="font-bold text-lg border-b border-white/10 pb-4">Notification Preferences</h2>
                {[
                  { key: "email" as keyof typeof notifs, label: "Email Notifications", desc: "Receive meeting summaries via email" },
                  { key: "push" as keyof typeof notifs, label: "Push Notifications", desc: "Browser push alerts for new insights" },
                  { key: "weekly" as keyof typeof notifs, label: "Weekly Digest", desc: "Weekly summary of your clarity scores" },
                  { key: "mentions" as keyof typeof notifs, label: "Task Mentions", desc: "Get notified when assigned a task" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <p className="font-medium text-sm">{label}</p>
                      <p className="text-xs text-white/50 mt-0.5">{desc}</p>
                    </div>
                    <ToggleSwitch enabled={notifs[key]} onChange={() => setNotifs(n => ({ ...n, [key]: !n[key] }))} />
                  </div>
                ))}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="glass-card p-6 space-y-6">
                <h2 className="font-bold text-lg border-b border-white/10 pb-4">Security Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1.5">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50 transition-all placeholder-white/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1.5">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50 transition-all placeholder-white/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/60 mb-1.5">Confirm Password</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-violet/50 transition-all placeholder-white/20" />
                  </div>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-sm font-medium mb-3">Two-Factor Authentication</p>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                    <div>
                      <p className="text-sm font-medium">Authenticator App</p>
                      <p className="text-xs text-white/50">Not configured</p>
                    </div>
                    <button className="text-xs text-brand-violet hover:underline">Enable 2FA</button>
                  </div>
                </div>
                <button onClick={handleSave} className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-white/90 transition-colors">
                  {saved ? <><Check className="w-4 h-4 text-green-600" /> Saved!</> : "Update Password"}
                </button>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <div className="glass-card p-6 space-y-6">
                <h2 className="font-bold text-lg border-b border-white/10 pb-4">Appearance</h2>
                <div>
                  <p className="text-sm font-medium mb-3">Theme</p>
                  <div className="flex gap-3">
                    {[
                      { label: "Dark", active: true, bg: "bg-[#050505]" },
                      { label: "Light", active: false, bg: "bg-white" },
                      { label: "System", active: false, bg: "bg-gradient-to-r from-[#050505] to-white" },
                    ].map(({ label, active, bg }) => (
                      <button key={label} className={`flex-1 py-6 rounded-xl border-2 transition-all ${active ? "border-brand-violet" : "border-white/10 hover:border-white/30"}`}>
                        <div className={`w-8 h-8 rounded-lg ${bg} mx-auto mb-2 border border-white/20`} />
                        <p className="text-xs font-medium">{label}</p>
                        {active && <Check className="w-4 h-4 text-brand-violet mx-auto mt-1" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-3">Accent Color</p>
                  <div className="flex gap-3">
                    {["#8b5cf6", "#06b6d4", "#f59e0b", "#ef4444", "#22c55e"].map((color) => (
                      <button
                        key={color}
                        style={{ background: color }}
                        className="w-10 h-10 rounded-full border-2 border-white/20 hover:scale-110 transition-transform"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Billing Tab */}
            {activeTab === "billing" && (
              <div className="space-y-4">
                <div className="glass-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-bold text-lg">Current Plan</h2>
                      <p className="text-white/50 text-sm">You are on the Free tier</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold">FREE</span>
                  </div>
                  <div className="space-y-2 mb-6">
                    {["5 meetings/month", "Standard AI summaries", "Basic mind maps", "7-day history"].map(f => (
                      <div key={f} className="flex items-center gap-2 text-sm text-white/70">
                        <Check className="w-4 h-4 text-brand-cyan" /> {f}
                      </div>
                    ))}
                  </div>
                  <button className="bg-white text-black px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-white/90 transition-colors hover:scale-105 active:scale-95">
                    Upgrade to Pro — $29/mo
                  </button>
                </div>
                <div className="glass-card p-6">
                  <h3 className="font-bold mb-4">Payment Method</h3>
                  <p className="text-sm text-white/50">No payment method on file.</p>
                  <button className="mt-3 text-sm text-brand-violet hover:underline">+ Add card</button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </div>
  )
}
