import { useState } from "react";

const SETTINGS_SECTIONS = ["Account", "Password", "Notifications", "Privacy", "Danger Zone"];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("Account");
  const [showDelete, setShowDelete] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-16 max-w-[1440px] mx-auto px-4 md:px-8">
      <h1 className="text-3xl font-bold text-white font-['Outfit'] mb-8">Settings</h1>

      <div className="flex gap-6 flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="md:w-48 shrink-0">
          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto scrollbar-hidden">
            {SETTINGS_SECTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSection(s)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all text-left ${
                  activeSection === s
                    ? s === "Danger Zone"
                      ? "bg-red-500/15 text-red-400 border border-red-500/30"
                      : "bg-[#7c3aed]/20 text-[#a855f7] border border-[#7c3aed]/30"
                    : "text-[var(--muted-foreground)] hover:text-white hover:bg-white/5"
                }`}
              >
                {s}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 max-w-lg">
          {activeSection === "Account" && (
            <div className="glass rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-bold text-white font-['Outfit'] mb-5">Account Details</h2>
              <div className="space-y-4">
                {[
                  { label: "Full Name", value: "Alex Rivera", type: "text" },
                  { label: "Email Address", value: "alex.rivera@email.com", type: "email" },
                  { label: "Username", value: "alex_rivera", type: "text" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">{f.label}</label>
                    <input defaultValue={f.value} type={f.type} className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all" />
                  </div>
                ))}
                <button className="w-full py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors mt-2">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeSection === "Password" && (
            <div className="glass rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-bold text-white font-['Outfit'] mb-5">Change Password</h2>
              <div className="space-y-4">
                {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                  <div key={label}>
                    <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">{label}</label>
                    <input type="password" placeholder="••••••••" className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted-foreground)] focus:outline-none focus:border-[#7c3aed] transition-all" />
                  </div>
                ))}
                <button className="w-full py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors mt-2">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeSection === "Notifications" && (
            <div className="glass rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-bold text-white font-['Outfit'] mb-5">Notification Preferences</h2>
              <div className="space-y-1">
                {[
                  { label: "Weekly recommendations digest", desc: "Get personalized picks every week" },
                  { label: "New movie alerts", desc: "When movies matching your taste are added" },
                  { label: "Movie request status", desc: "Updates on your movie requests" },
                  { label: "Trending alerts", desc: "When a trending movie matches your interests" },
                  { label: "Marketing emails", desc: "Product updates and announcements" },
                ].map((n, i) => (
                  <div key={n.label} className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
                    <div>
                      <p className="text-sm text-white font-medium">{n.label}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{n.desc}</p>
                    </div>
                    <button className={`w-11 h-6 rounded-full relative shrink-0 transition-colors ${i < 3 ? "bg-[#7c3aed]" : "bg-[var(--muted)]"}`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${i < 3 ? "right-1" : "left-1"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "Privacy" && (
            <div className="glass rounded-2xl p-6 border border-[var(--border)]">
              <h2 className="text-xl font-bold text-white font-['Outfit'] mb-5">Privacy Settings</h2>
              <div className="space-y-1">
                {[
                  { label: "Public profile", desc: "Others can see your watched list" },
                  { label: "Share watch history", desc: "Contribute anonymously to collaborative recommendations" },
                  { label: "Personalized recommendations", desc: "Use your history to tailor content" },
                ].map((n, i) => (
                  <div key={n.label} className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
                    <div>
                      <p className="text-sm text-white font-medium">{n.label}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{n.desc}</p>
                    </div>
                    <button className={`w-11 h-6 rounded-full relative shrink-0 transition-colors ${i !== 0 ? "bg-[#7c3aed]" : "bg-[var(--muted)]"}`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${i !== 0 ? "right-1" : "left-1"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "Danger Zone" && (
            <div className="glass rounded-2xl p-6 border border-red-500/30">
              <h2 className="text-xl font-bold text-red-400 font-['Outfit'] mb-5">Danger Zone</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5">
                  <p className="text-sm text-white font-medium mb-1">Delete Account</p>
                  <p className="text-xs text-[var(--muted-foreground)] mb-3">This will permanently delete your account, watch history, and all personalization data. This action cannot be undone.</p>
                  <button onClick={() => setShowDelete(true)} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors">
                    Delete My Account
                  </button>
                </div>
              </div>

              {showDelete && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowDelete(false)} />
                  <div className="relative glass rounded-2xl p-6 w-full max-w-sm border border-red-500/40">
                    <h3 className="text-lg font-bold text-white font-['Outfit'] mb-2">Are you sure?</h3>
                    <p className="text-sm text-[var(--muted-foreground)] mb-5">This will permanently delete your account. All your data will be lost.</p>
                    <div className="flex gap-3">
                      <button onClick={() => setShowDelete(false)} className="flex-1 py-2 rounded-xl border border-[var(--border)] text-sm text-[var(--muted-foreground)] hover:text-white">Cancel</button>
                      <button className="flex-1 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors">Delete Account</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
