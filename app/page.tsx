"use client";
import React, { useState } from 'react';
import { Terminal, Database, FileCode, ShieldAlert, Sparkles, Cpu, Zap, Code, Shield } from 'lucide-react';

export default function QiffieApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // --- 1. LANDING PAGE (Public View) ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#E2E4E6] text-[#0F172A] font-sans">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FDBA74] rounded-lg flex items-center justify-center border-2 border-[#0F172A] shadow-sm font-black text-xl italic">Q</div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">QIFFIE</span>
          </div>
          <button 
            onClick={() => setIsLoggedIn(true)}
            className="bg-[#0F172A] text-white px-8 py-2 rounded-full text-sm font-black hover:scale-105 transition shadow-lg"
          >
            LOGIN / SIGNUP
          </button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-5xl mx-auto text-center pt-20 pb-32 px-6">
          <div className="inline-flex items-center gap-2 bg-white/50 border border-[#0F172A]/10 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest mb-8">
            <Sparkles size={12} className="text-[#FDBA74]" /> THE WORLD'S FIRST AI-OS FOR COMMERCE
          </div>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase">
            Build any site <br/> <span className="text-[#FDBA74] italic font-serif lowercase">with a prompt.</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-600 font-bold mb-10">
            Get Shopify's simplicity with cPanel's full backend power. One prompt. Total control.
          </p>
          <button 
            onClick={() => setIsLoggedIn(true)}
            className="bg-white border-4 border-[#0F172A] px-10 py-5 rounded-2xl font-black text-xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            Start Building Free ✨
          </button>
        </section>

        {/* Features Preview */}
        <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 pb-20">
          <LandingCard icon={<Zap />} title="AI Builder" desc="Prompt to full-stack website in 60 seconds." />
          <LandingCard icon={<Code />} title="Q-Panel" desc="Full file & database access for developers." />
          <LandingCard icon={<Shield />} title="Edge Security" desc="Built on Cloudflare for lightning speed." />
        </section>
      </div>
    );
  }

  // --- 2. DASHBOARD (Private View - After Login) ---
  return (
    <div className="min-h-screen bg-gray-50 text-[#0F172A] flex">
      {/* Mini Sidebar */}
      <aside className="w-64 bg-[#E2E4E6] border-r-4 border-[#0F172A] hidden md:flex flex-col">
        <div className="p-6 font-black text-2xl border-b-4 border-[#0F172A] italic">QIFFIE</div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="p-3 bg-[#FDBA74] border-2 border-[#0F172A] rounded-xl font-bold text-sm">Dashboard</div>
          <div className="p-3 hover:bg-white rounded-xl font-bold text-sm transition cursor-pointer">Orders</div>
          <div className="p-3 hover:bg-white rounded-xl font-bold text-sm transition cursor-pointer font-serif italic">Q-Panel</div>
          <div className="p-3 hover:bg-white rounded-xl font-bold text-sm transition cursor-pointer">AI Ads</div>
        </nav>
        <button 
          onClick={() => setIsLoggedIn(false)}
          className="m-4 p-3 bg-[#0F172A] text-white rounded-xl font-bold text-xs"
        >
          LOGOUT
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b-4 border-[#0F172A] flex items-center justify-between px-8">
          <h2 className="font-black text-xs uppercase tracking-widest">Control Center / Dashboard</h2>
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-[#FDBA74] border-2 border-[#0F172A] rounded-full"></div>
             <span className="text-xs font-black italic">ADMIN_ROOT</span>
          </div>
        </header>

        <div className="p-8 space-y-8">
           {/* Prompt Bar in Dashboard */}
           <div className="bg-white border-4 border-[#0F172A] p-4 rounded-2xl flex items-center shadow-lg">
             <input 
               type="text" 
               placeholder="Update my site: Add a dark mode and a sale banner..." 
               className="flex-1 outline-none font-bold p-2"
             />
             <button className="bg-[#FDBA74] border-2 border-[#0F172A] px-6 py-2 rounded-lg font-black text-xs uppercase">Run ✨</button>
           </div>

           {/* Stats */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 border-4 border-[#0F172A] rounded-2xl">
                <p className="text-[10px] font-black text-gray-400 uppercase">Sales</p>
                <h3 className="text-3xl font-black">Rs. 0.00</h3>
              </div>
              <div className="bg-[#0F172A] p-6 border-4 border-[#0F172A] rounded-2xl text-[#FDBA74]">
                <p className="text-[10px] font-black uppercase opacity-60">Q-Panel Status</p>
                <h3 className="text-xl font-black italic">Root Access Active</h3>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}

function LandingCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 bg-white border-4 border-[#0F172A] rounded-[2rem] shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
      <div className="text-[#FDBA74] mb-4">{icon}</div>
      <h3 className="text-xl font-black uppercase mb-2">{title}</h3>
      <p className="text-gray-500 text-sm font-bold leading-tight">{desc}</p>
    </div>
  );
}