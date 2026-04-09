"use client";
import React from 'react';
import { Home, ShoppingCart, Terminal, Megaphone, Settings, Globe } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const menu = [
    { icon: <Home size={18}/>, label: 'Dashboard', href: '/dashboard' },
    { icon: <ShoppingCart size={18}/>, label: 'Orders', href: '/dashboard/orders' },
    { icon: <Terminal size={18}/>, label: 'Q-Panel (cPanel)', href: '/dashboard/qpanel' },
    { icon: <Megaphone size={18}/>, label: 'AI Ads', href: '/dashboard/ads' },
    { icon: <Globe size={18}/>, label: 'Online Store', href: '/' },
  ];

  return (
    <aside className="w-64 bg-[#E2E4E6] border-r-4 border-[#0F172A] h-screen hidden md:flex flex-col shrink-0">
      <div className="p-6 font-black text-2xl border-b-4 border-[#0F172A] italic tracking-tighter text-[#0F172A]">
        QIFFIE
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => (
          <Link key={item.label} href={item.href} className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-[#0F172A] hover:bg-[#FDBA74] border-2 border-transparent hover:border-[#0F172A] rounded-xl transition-all group">
            <span className="group-hover:scale-110 transition">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t-4 border-[#0F172A] bg-[#FDBA74] font-black text-[10px] uppercase tracking-widest text-[#0F172A]">
        AI Status: Online
      </div>
    </aside>
  );
}