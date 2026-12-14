import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useToast } from "../components/Toast";
import ProfileAvatar from "../components/ProfileAvatar";
import { CURRENT_USER, MOVIES } from "../data/movies";
import { useUserAvatar } from "../context/UserAvatarContext";
import { useNavigate } from "react-router";

const TABS = ["Overview", "Watched Movies", "My List", "Preferences", "Recommendation Settings"];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { avatarUrl, setAvatarUrl, clearAvatarUrl } = useUserAvatar();
  const [activeTab, setActiveTab] = useState("Overview");
  const [savingAvatar, setSavingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const user = CURRENT_USER;
  const watched = MOVIES.filter((m) => m.watched);
  const myList = MOVIES.filter((m) => m.inList);

  const handleAvatarUpload = () => fileInputRef.current?.click();

  const onAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Please choose an image file.", "error");
      return;
    }

    setSavingAvatar(true);
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarUrl(typeof reader.result === "string" ? reader.result : null);
      setSavingAvatar(false);
      showToast("Profile image updated.");
    };
    reader.onerror = () => {
      setSavingAvatar(false);
      showToast("We couldn't read that image.", "error");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 max-w-[1440px] mx-auto px-4 md:px-8">
      {/* Profile header */}
      <div className="glass rounded-2xl p-6 border border-[var(--border)] mb-8">
        <div className="flex items-center gap-5 flex-wrap">
          <div className="relative">
            <ProfileAvatar
              name={user.name}
              size="xl"
              className="ring-4 ring-[#7c3aed]/40"
              imageClassName="ring-4 ring-[#7c3aed]/40"
            />
            <button
              type="button"
              onClick={() => setActiveTab("Preferences")}
              className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#7c3aed] flex items-center justify-center border-2 border-[var(--background)] hover:bg-[#6d28d9] transition-colors"
              title="Edit profile image"
            >
              <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                <path d="m15.232 5.232 3.536 3.536m-2.036-5.036a2.5 2.5 0 1 1 3.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white font-['Outfit']">{user.name}</h1>
            <p className="text-[var(--muted-foreground)] text-sm">{user.email}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-1">Member since {new Date(user.joinDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
          </div>
          <div className="flex gap-6">
            {[
              { label: "Watched", value: user.watchedCount },
              { label: "Liked", value: user.likedCount },
              { label: "Genres", value: user.favoriteGenres.length },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-black text-white font-['Outfit']">{stat.value}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {user.favoriteGenres.map((g) => (
            <span key={g} className="px-2.5 py-1 rounded-full bg-[#7c3aed]/15 border border-[#7c3aed]/25 text-[#a855f7] text-xs font-medium">{g}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto scrollbar-hidden">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab ? "bg-[#7c3aed] text-white" : "border border-[var(--border)] text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-5 border border-[var(--border)]">
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-4">Watching History</h3>
            <div className="space-y-3">
              {watched.map((m) => (
                <button key={m.id} onClick={() => navigate(`/movie/${m.id}`)} className="w-full flex items-center gap-3 hover:bg-white/5 rounded-lg p-1 transition-colors text-left">
                  <img src={m.poster} alt={m.title} className="w-10 h-14 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">{m.title}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{m.year}</p>
                  </div>
                  <span className="text-lg">{m.liked === "loved" ? "👍" : m.liked === "liked" ? "🙂" : m.liked === "okay" ? "😐" : "👎"}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="glass rounded-2xl p-5 border border-[var(--border)]">
            <h3 className="text-lg font-bold text-white font-['Outfit'] mb-4">My List</h3>
            <div className="space-y-3">
              {myList.length === 0 ? (
                <p className="text-sm text-[var(--muted-foreground)]">No movies in your list yet.</p>
              ) : myList.map((m) => (
                <button key={m.id} onClick={() => navigate(`/movie/${m.id}`)} className="w-full flex items-center gap-3 hover:bg-white/5 rounded-lg p-1 transition-colors text-left">
                  <img src={m.poster} alt={m.title} className="w-10 h-14 object-cover rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium truncate">{m.title}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{m.year}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Preferences" && (
        <div className="max-w-lg glass rounded-2xl p-6 border border-[var(--border)]">
          <h3 className="text-lg font-bold text-white font-['Outfit'] mb-5">Preferences</h3>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onAvatarChange}
          />
          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--border)] bg-white/5 p-4">
              <div className="flex items-center gap-4">
                <ProfileAvatar
                  name={user.name}
                  size="lg"
                  className="ring-4 ring-[#7c3aed]/25 shrink-0"
                  imageClassName="ring-4 ring-[#7c3aed]/25 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">Profile image</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">
                    Upload a photo so your navbar avatar matches your profile.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <button
                      type="button"
                      onClick={handleAvatarUpload}
                      disabled={savingAvatar}
                      className="px-3 py-2 rounded-xl bg-[#7c3aed] text-white text-xs font-semibold hover:bg-[#6d28d9] transition-colors disabled:opacity-60"
                    >
                      {savingAvatar ? "Uploading..." : avatarUrl ? "Change image" : "Upload image"}
                    </button>
                    {avatarUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          clearAvatarUrl();
                          showToast("Profile image removed.");
                        }}
                        className="px-3 py-2 rounded-xl border border-[var(--border)] text-xs text-[var(--muted-foreground)] hover:text-white hover:border-[#7c3aed]/40 transition-all"
                      >
                        Remove image
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Display Name</label>
              <input defaultValue={user.name} className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--card-foreground)] mb-1.5">Email</label>
              <input defaultValue={user.email} type="email" className="w-full bg-[var(--secondary)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#7c3aed] transition-all" />
            </div>
            <button className="w-full py-2.5 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      )}

      {activeTab === "Recommendation Settings" && (
        <div className="max-w-lg glass rounded-2xl p-6 border border-[var(--border)]">
          <h3 className="text-lg font-bold text-white font-['Outfit'] mb-5">Recommendation Settings</h3>
          <div className="space-y-4">
            {[
              { label: "Content-based recommendations", desc: "Based on movies you've watched" },
              { label: "Collaborative filtering", desc: "Based on users similar to you" },
              { label: "Trending movies", desc: "Include popular picks in recommendations" },
              { label: "Email notifications", desc: "Get weekly recommendation digests" },
            ].map((setting) => (
              <div key={setting.label} className="flex items-center justify-between py-3 border-b border-[var(--border)] last:border-0">
                <div>
                  <p className="text-sm text-white font-medium">{setting.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{setting.desc}</p>
                </div>
                <button className="w-11 h-6 rounded-full bg-[#7c3aed] relative shrink-0">
                  <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
