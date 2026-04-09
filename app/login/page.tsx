"use client";
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic yahan aaye gi, abhi ke liye direct dashboard
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#E2E4E6] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border-4 border-[#0F172A] rounded-[2.5rem] shadow-[12px_12px_0px_0px_#0F172A] overflow-hidden">
        <div className="bg-[#0F172A] p-8 text-center">
          <div className="w-16 h-16 bg-[#FDBA74] border-2 border-white rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg transform -rotate-6">
            <span className="text-3xl font-black italic text-[#0F172A]">Q</span>
          </div>
          <h2 className="text-white text-2xl font-black italic tracking-tighter uppercase">Welcome to Qiffie</h2>
          <p className="text-[#FDBA74] text-[10px] font-bold tracking-[0.2em] uppercase mt-2">Secure AI Gateway</p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="email" 
                required
                placeholder="admin@qiffie.com"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-[#0F172A] rounded-xl focus:bg-[#FDBA74]/10 outline-none font-bold transition"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-gray-400 ml-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-[#0F172A] rounded-xl focus:bg-[#FDBA74]/10 outline-none font-bold transition"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#0F172A] text-[#FDBA74] py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Authorize & Enter 
          </button>

          <p className="text-center text-xs font-bold text-gray-500">
            Don't have an account? <Link href="/" className="text-[#0F172A] border-b-2 border-[#FDBA74]">Request Access</Link>
          </p>
        </form>
      </div>
    </div>
  );
}