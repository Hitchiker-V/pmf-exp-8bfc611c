'use client';

import { useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = (document.getElementById('email') as HTMLInputElement).value.trim();
    if (!emailInput) return;

    setStatus('loading');

    try {
      const response = await fetch('https://xfkziloyyotnnxkypgmb.supabase.co/functions/v1/capture-signal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhma3ppbG95eW90bm54a3lwZ21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0MzE5MTAsImV4cCI6MjA5NDAwNzkxMH0.0uiWtaFifM20h5-sSV4dtpf7ID_uH_W_lSe9rPqjnEA'
        },
        body: JSON.stringify({
          experiment_id: "8bfc611c",
          signal_type: "email_signup",
          value: emailInput,
          raw_data: { source: "landing_page" }
        })
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* HERO */}
      <div className="max-w-4xl mx-auto text-center pt-20 px-6">
        <h1 className="text-6xl font-bold tracking-tighter mb-6">Find Out Exactly When AI Will Replace You</h1>
        <p className="text-2xl text-zinc-400 mb-10">Stop guessing. Get your personalized AI displacement timeline and a role-specific survival plan — before your employer decides for you.</p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input 
            type="email" 
            id="email" 
            placeholder="your@email.com" 
            required 
            className="w-full px-8 py-5 bg-zinc-900 border border-zinc-700 rounded-3xl text-xl focus:outline-none focus:border-white"
          />
          <button 
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-white hover:bg-zinc-100 text-black py-5 px-8 rounded-3xl font-semibold text-2xl transition disabled:opacity-70"
          >
            {status === 'loading' ? 'Submitting...' : 
             status === 'success' ? '✅ Success!' : 
             'Get My Displacement Score + Survival Plan — $19'}
          </button>
        </form>
        <p className="text-xs text-zinc-500 mt-6">One-time $19 — less than a lunch meeting, more valuable than your next performance review.</p>
      </div>

      {/* PROBLEM SECTION */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">The Threat Is Real. The Timeline Is Closer Than You Think.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          
          <div className="bg-zinc-900 p-8 rounded-3xl">
            85 million jobs will be displaced by AI by 2025 — and white-collar roles are no longer safe from the cut list.
          </div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">
            Generic 'learn to code' advice won't save a 38-year-old Senior Manager with a mortgage, two kids, and a $130K salary to protect.
          </div>
          
          <div className="bg-zinc-900 p-8 rounded-3xl">
            Every week you wait without a role-specific plan is a week your employer is quietly running the numbers on your position.
          </div>
          
        </div>
      </div>

      {/* SOLUTION SECTION */}
      <div className="bg-zinc-900 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8">Your Personalized AI Displacement Score — Built From Real Labor Data, Not Guesswork</h2>
          <p className="text-xl text-zinc-400 text-center max-w-2xl mx-auto mb-12">DisplacementScore analyzes your exact job title, industry, years of experience, and core daily tasks against BLS automation probability data and McKinsey displacement research to give you a precise risk score, a projected replacement timeline in months, and three skill pivots ranked by income-protection ROI — all delivered as a branded PDF report in under 3 minutes.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-zinc-950 p-8 rounded-3xl">
              0–100 AI Displacement Risk Score calibrated to your specific role and task profile — not your job category, your job.
            </div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">
              Projected displacement timeline in months so you know exactly how much runway you have to act.
            </div>
            
            <div className="bg-zinc-950 p-8 rounded-3xl">
              3 prioritized skill pivots ranked by ROI — the highest-leverage moves to protect your income, ranked for your situation.
            </div>
            
          </div>
        </div>
      </div>

      <div className="text-center py-12 text-zinc-500 text-sm">
        Powered by PMF Autopilot • Experiment #8bfc611c
      </div>
    </main>
  );
}