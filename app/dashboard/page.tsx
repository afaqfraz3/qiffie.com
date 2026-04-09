"use client";
import React from 'react';
import { Sparkles, Activity, Globe, Zap, Settings, ArrowUpRight, Code } from 'lucide-react';

export default function DashboardMain() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-4 border-[#0F172A] pb-6">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Command Center</h1>
          <p className="text-gray-500 font-bold text-sm">Welcome back, Chief. Your AI agents are standing by.</p>
        </div>
        <div className="flex gap-2">
           <button className="bg-white border-2 border-[#0F172A] px-4 py-2 rounded-xl text-xs font-black hover:bg-[#FDBA74] transition uppercase shadow-[4px_4px_0px_0px_#0F172A]">View Live Site</button>
           <button className="bg-[#0F172A] text-white px-4 py-2 rounded-xl text-xs font-black hover:scale-105 transition uppercase">Deploy Updates</button>
        </div>
      </div>

      {/* 2. The AI Magic Bar (Core Feature) */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-[#FDBA74] to-[#0F172A] rounded-2xl blur opacity-25 group-hover:opacity-50 transition"></div>
        <div className="relative bg-white border-4 border-[#0F172A] p-4 rounded-2xl flex items-center gap-4 shadow-xl">
          <div className="bg-[#FDBA74] p-2 rounded-lg border-2 border-[#0F172A]">
            <Sparkles size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Tell AI to change something: 'Add a discount section' or 'Change theme to dark'..." 
            className="flex-1 bg-transparent outline-none font-bold text-lg placeholder:text-gray-300"
          />
          <button className="bg-[#0F172A] text-[#FDBA74] px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-black transition">
            EXECUTE ✨
          </button>
        </div>
      </div>

      {/* 3. Main Stats & Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sales Card */}
        <div className="bg-[#FDBA74] p-8 border-4 border-[#0F172A] rounded-[2rem] shadow-[8px_8px_0px_0px_#0F172A]">
          <div className="flex justify-between items-start mb-4">
            <Zap size={24} />
            <span className="text-[10px] font-black bg-[#0F172A] text-white px-2 py-1 rounded">+12%</span>
          </div>
          <p className="text-xs font-black uppercase opacity-70">Project Revenue</p>
          <h2 className="text-4xl font-black mt-2">Rs. 0.00</h2>
        </div>

        {/* Live Status Card */}
        <div className="bg-white p-8 border-4 border-[#0F172A] rounded-[2rem] shadow-[8px_8px_0px_0px_#0F172A]">
          <div className="flex justify-between items-start mb-4 text-green-600">
            <Globe size={24} />
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
          </div>
          <p className="text-xs font-black uppercase text-gray-400">Site Status</p>
          <h2 className="text-2xl font-black mt-2 uppercase italic tracking-tighter text-[#0F172A]">Qiffie-Live-v1</h2>
        </div>

        {/* Q-Panel Quick Access */}
        <div className="bg-[#0F172A] p-8 border-4 border-[#0F172A] rounded-[2rem] text-white shadow-[8px_8px_0px_0px_#FDBA74] group cursor-pointer">
          <div className="flex justify-between items-start mb-4 text-[#FDBA74]">
            <Code size={24} />
            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
          </div>
          <p className="text-xs font-black uppercase opacity-60">Backend Access</p>
          <h2 className="text-2xl font-black mt-2 italic">Open Q-Panel</h2>
        </div>
      </div>

      {/* 4. Recent AI Operations (The Terminal Feel) */}
      <div className="bg-white border-4 border-[#0F172A] rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-[#0F172A] p-4 flex items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-[#FDBA74]"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-white text-[10px] font-mono font-bold tracking-widest">LIVE_OPERATIONS_LOG</span>
        </div>
        <div className="p-6 space-y-4 font-mono text-sm">
          <div className="flex gap-4 items-center text-gray-400 border-b border-gray-100 pb-2">
            <span className="w-20 text-[10px] font-bold">10:42 PM</span>
            <span className="text-[#0F172A] font-bold uppercase text-xs bg-[#FDBA74] px-1 px-1">SUCCESS</span>
            <p>Database schema updated via AI Agent...</p>
          </div>
          <div className="flex gap-4 items-center text-gray-400 border-b border-gray-100 pb-2">
            <span className="w-20 text-[10px] font-bold">10:30 PM</span>
            <span className="text-[#0F172A] font-bold uppercase text-xs bg-gray-200 px-2 px-1">INFO</span>
            <p>New SSL certificate provisioned for custom domain.</p>
          </div>
          <div className="flex gap-4 items-center text-gray-400">
            <span className="w-20 text-[10px] font-bold">10:15 PM</span>
            <span className="text-[#0F172A] font-bold uppercase text-xs bg-[#FDBA74] px-1 px-1">AI_MSG</span>
            <p className="italic">"Waiting for your next prompt to build features..."</p>
          </div>
        </div>
      </div>
    </div>
  );
}