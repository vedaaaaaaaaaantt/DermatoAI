export default function Header({ activeTab }) {
  const titles = {
    dashboard: { label: "Dashboard", sub: "Overview of your diagnostic activity" },
    scan: { label: "AI Scan", sub: "Upload a skin image and get an instant AI diagnosis" },
    history: { label: "History", sub: "Past scans and results" },
    settings: { label: "Settings", sub: "Account and preferences" },
  };

  const current = titles[activeTab] || titles.scan;

  return (
    <header className="h-[60px] flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#0d0f13]/80 backdrop-blur-sm sticky top-0 z-20">
      <div>
        <h1
          className="text-white font-semibold text-[15px] leading-none"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {current.label}
        </h1>
        <p className="text-white/30 text-xs mt-0.5">{current.sub}</p>
      </div>

      <div className="flex items-center gap-2">
        {/* Status pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-400 text-xs font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Model Online
          </span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1" />

        {/* Upgrade button */}
        <button className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-[1.02] transition-all duration-150" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" fill="white"/>
          </svg>
          Upgrade
        </button>

        {/* Notification bell */}
        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all relative">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold cursor-pointer hover:ring-2 hover:ring-violet-500/40 transition-all">
          Dr
        </div>
      </div>
    </header>
  );
}
