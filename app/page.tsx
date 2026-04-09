"use client";
import React from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Code, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#E2E4E6] text-[#0F172A] font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FDBA74] rounded-lg flex items-center justify-center border-2 border-[#0F172A] shadow-sm font-black text-xl italic">Q</div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">QIFFIE</span>
        </div>
        
        {/* Login Link Added Here */}
        <Link href="/login" className="bg-[#0F172A] text-white px-8 py-2 rounded-full font-black text-sm hover:scale-105 transition shadow-lg">
          LOGIN
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center pt-20 pb-32 px-6">
        <div className="inline-flex items-center gap-2 bg-white/50 border border-[#0F172A]/10 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest mb-8">
          <Sparkles size={12} className="text-[#FDBA74]" /> THE WORLD'S FIRST AI-OS FOR COMMERCE
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase">
          Build any site <br/> 
          <span className="text-[#FDBA74] italic font-serif lowercase">with a prompt.</span>
        </h1>
        
        <p className="max-w-xl mx-auto text-gray-600 font-bold mb-10">
          Get Shopify's simplicity with cPanel's full backend power. One prompt. Total control.
        </p>

        {/* Get Started Link Added Here */}
        <Link href="/login" className="inline-block bg-white border-4 border-[#0F172A] px-10 py-5 rounded-2xl font-black text-xl shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
          Start Building Free ✨
        </Link>
      </section>

      {/* Features Preview */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 pb-20">
        <FeatureCard icon={<Zap />} title="AI Builder" desc="Prompt to full-stack website in 60 seconds." />
        <FeatureCard icon={<Code />} title="Q-Panel" desc="Full file & database access for developers." />
        <FeatureCard icon={<Shield />} title="Edge Security" desc="Built on Cloudflare for lightning speed." />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-8 bg-white border-4 border-[#0F172A] rounded-[2rem] shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
      <div className="text-[#FDBA74] mb-4">{icon}</div>
      <h3 className="text-xl font-black uppercase mb-2">{title}</h3>
      <p className="text-gray-500 text-sm font-bold leading-tight">{desc}</p>
    </div>
  );
}