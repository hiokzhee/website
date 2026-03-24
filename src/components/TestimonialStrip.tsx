import React from 'react';
import { motion } from 'motion/react';

const testimonials = [
  {
    name: "Sarah Lim",
    role: "SME Owner",
    quote: "AI Heroes transformed our lead gen. Absolutely essential.",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "John Tan",
    role: "Retail Manager",
    quote: "The automation is seamless. Saved us hours every day.",
    avatar: "https://i.pravatar.cc/150?u=john"
  },
  {
    name: "Emily Wong",
    role: "Agency Founder",
    quote: "Best investment for our scaling efforts. Highly recommend.",
    avatar: "https://i.pravatar.cc/150?u=emily"
  },
  {
    name: "David Chen",
    role: "Tech Lead",
    quote: "Incredible platform. The AI agents are genuinely smart.",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

export default function TestimonialStrip() {
  return (
    <section className="w-full py-12 md:py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Left Headline */}
        <div className="lg:col-span-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-100 rounded-full shadow-sm mb-6">
            <svg viewBox="0 0 24 24" width="16" height="16" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 7.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 4.09 14.97 3 12 3c-4.3 0-8.01 2.47-9.82 6.07l3.15 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-slate-900 font-black uppercase tracking-widest text-[10px]">4.6 Google Reviews</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] tracking-tighter mb-6 font-display">
            Trusted & loved <br />
            by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#4cc9f0]">3000+ SMEs</span>
          </h2>
        </div>

        {/* Right Testimonial Strip */}
        <div className="lg:col-span-8 w-full relative overflow-hidden">
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
          
          <motion.div 
            className="flex gap-8"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div 
                key={i} 
                className="shrink-0 w-[400px] bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col gap-8 transition-all hover:shadow-xl hover:border-blue-100 group"
              >
                <p className="text-slate-500 text-lg leading-relaxed flex-1 font-medium italic">"{t.quote}"</p>
                <div className="flex items-center gap-5">
                  <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full object-cover shrink-0 border-2 border-slate-50 group-hover:border-blue-100 transition-colors" />
                  <div>
                    <p className="text-slate-900 font-black text-base tracking-tight">{t.name}</p>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
