"use client";

import React, { useState, useEffect } from "react";

// Icons
function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
  );
}

function FolderIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
  );
}

function ChartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
  );
}

function CloudIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19a5.5 5.5 0 0 0 2.5-10.5 8.5 8.5 0 1 0-16 3 4.5 4.5 0 0 0 2.5 8.5h11Z"/></svg>
  );
}

function UsersIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  );
}

function PortalCard({ title, description, icon, color }: { title: string, description: string, icon: React.ReactNode, color: string }) {
  const colorMap: Record<string, string> = {
    cyan: "hover:border-cyan-500/50 hover:bg-cyan-500/5",
    purple: "hover:border-purple-500/50 hover:bg-purple-500/5",
    emerald: "hover:border-emerald-500/50 hover:bg-emerald-500/5",
    blue: "hover:border-blue-500/50 hover:bg-blue-500/5",
    amber: "hover:border-amber-500/50 hover:bg-amber-500/5",
    zinc: "hover:border-white/50 hover:bg-white/5",
  };

  const iconColorMap: Record<string, string> = {
    cyan: "text-cyan-400",
    purple: "text-purple-400",
    emerald: "text-emerald-400",
    blue: "text-blue-400",
    amber: "text-amber-400",
    zinc: "text-zinc-400",
  };

  return (
    <div className={`group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 cursor-pointer ${colorMap[color]}`}>
      <div className={`mb-6 p-3 w-fit rounded-xl bg-white/5 border border-white/10 ${iconColorMap[color]} group-hover:scale-110 transition-transform duration-500`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 group-hover:translate-x-1 transition-transform duration-500">{title}</h3>
      <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">{description}</p>
      
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="w-4 h-4 border-t-2 border-r-2 border-current opacity-20" />
      </div>
    </div>
  );
}

export default function Lobby() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,20,25,1)_0%,rgba(5,5,5,1)_100%)]" />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} 
        />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-12 flex flex-col min-h-screen">
        {/* Navigation / Top Bar */}
        <nav className="flex justify-between items-center mb-20">
          <div className="flex items-center gap-8">
            <div className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
              <div className="w-6 h-6 bg-cyan-500 rounded-sm rotate-45" />
              NEXUS
            </div>
            <div className="hidden md:flex items-center gap-1 px-4 py-2 rounded-full bg-white/5 border border-white/10 group focus-within:border-cyan-500/50 transition-all duration-300">
              <SearchIcon className="w-4 h-4 text-zinc-500 group-focus-within:text-cyan-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search commands..." 
                className="bg-transparent border-none outline-none text-sm text-zinc-300 placeholder:text-zinc-600 w-48 focus:w-64 transition-all duration-300"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-zinc-500">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                SERVER: HK-1
              </div>
              <div className="h-4 w-[1px] bg-white/10" />
              <div className="text-zinc-400">MAY 23, 2026</div>
            </div>
            <div className="relative group cursor-pointer">
              <div className="w-10 h-10 rounded-full border border-white/10 bg-gradient-to-br from-zinc-800 to-zinc-950 p-0.5 group-hover:border-cyan-500/50 transition-all duration-300">
                <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-sm font-bold text-cyan-400">
                  JD
                </div>
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 border-2 border-[#050505] rounded-full animate-bounce" />
            </div>
          </div>
        </nav>

        {/* Header Section */}
        <header className="mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest text-cyan-400 uppercase animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            System Online: Nexus-7
          </div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
            DIGITAL <br /> LOBBY
          </h1>
          <p className="max-w-xl text-lg text-zinc-400 leading-relaxed font-light">
            Welcome to the central command node. Access your applications, monitor real-time data, and manage your digital workspace from one unified interface.
          </p>
        </header>

        {/* Portal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          <PortalCard 
            title="Project Hub" 
            description="Manage your ongoing development tasks and repositories."
            icon={<FolderIcon />}
            color="cyan"
          />
          <PortalCard 
            title="Analytics" 
            description="Visualize system performance and user engagement metrics."
            icon={<ChartIcon />}
            color="purple"
          />
          <PortalCard 
            title="Security" 
            description="Configure access controls and monitor security protocols."
            icon={<ShieldIcon />}
            color="emerald"
          />
          <PortalCard 
            title="Cloud Storage" 
            description="Browse and organize your distributed file system."
            icon={<CloudIcon />}
            color="blue"
          />
          <PortalCard 
            title="Team Sync" 
            description="Coordinate with your team in real-time collaboration spaces."
            icon={<UsersIcon />}
            color="amber"
          />
          <PortalCard 
            title="System Settings" 
            description="Fine-tune your nexus environment and preferences."
            icon={<SettingsIcon />}
            color="zinc"
          />
        </div>

        {/* Footer Status Bar */}
        <footer className="mt-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-500 tracking-wider">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-zinc-600">LATENCY</span>
              <span className="text-emerald-500">12MS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-600">UPTIME</span>
              <span className="text-white">99.99%</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span>© 2026 DOOKER SYSTEMS INC.</span>
            <div className="h-4 w-[1px] bg-white/10" />
            <span className="text-cyan-400">ENCRYPTED CONNECTION</span>
          </div>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
