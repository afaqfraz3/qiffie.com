"use client";
import React from 'react';
import Sidebar from '@/components/sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-white text-[#0F172A] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b-4 border-[#0F172A] flex items-center justify-between px-8 shrink-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#FDBA74] border-2 border-[#0F172A] rounded shadow-sm"></div>
            <h2 className="font-black text-sm uppercase tracking-tighter">Control Center</h2>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs font-bold bg-[#0F172A] text-white px-3 py-1 rounded-full italic">PRO MODE</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}