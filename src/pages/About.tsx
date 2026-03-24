import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Users, 
  Zap, 
  MessageSquare, 
  Globe, 
  Target, 
  Heart, 
  Award, 
  ChevronRight,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PrimaryButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`relative overflow-hidden px-6 py-3 bg-[#0052FF] hover:bg-[#1A66FF] text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,82,255,0.4)] hover:shadow-[0_0_40px_rgba(0,82,255,0.8)] hover:-translate-y-1 active:scale-95 group ${className}`}
  >
    <span className="relative z-10 flex items-center justify-center gap-2 w-full">{children}</span>
    <motion.div
      animate={{ x: ['-300%', '300%'] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
      className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] z-0"
    />
  </button>
);

const About = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-600 selection:bg-blue-500/30 selection:text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-48 pb-32 md:pt-64 md:pb-56 px-6 overflow-hidden bg-white">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-indigo-500/10 blur-[120px] -z-10 rounded-full pointer-events-none" />
        
        {/* Grid Background */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>Our Mission</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 leading-[1.1] md:leading-[1] mb-10 tracking-tighter font-display">
              Empowering SMEs <br />
              <span className="text-gradient">With AI Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-14 max-w-3xl mx-auto font-light antialiased">
              ChatsHero was born from a simple vision: to make enterprise-grade AI accessible to every small and medium business in Southeast Asia. We believe technology should be a bridge, not a barrier.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Split Layout Story Section */}
      <section className="py-24 md:py-32 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight font-display">The Story Behind <br/>Malaysia's #1 AI Platform</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded in Kuala Lumpur, ChatsHero started as a small team of engineers and business strategists who saw the struggle of local merchants trying to keep up with the digital age.
              </p>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                We realized that while big corporations had the resources to build custom AI, SMEs were being left behind. We set out to change that by building a platform that's powerful enough for enterprises but simple enough for a neighborhood clinic or a local car dealer.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-black text-blue-600 mb-1">1,000+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Merchants</p>
                </div>
                <div>
                  <p className="text-4xl font-black text-blue-600 mb-1">50M+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Messages Handled</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/chatshero-team/1000/1000" 
                  alt="ChatsHero Team" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-[240px] hidden md:block">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
                  <Award className="text-white w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-slate-900 mb-1">Malaysia's Top Choice</p>
                <p className="text-xs text-slate-500">Recognized as the leading AI Agent platform for SMEs in 2026.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight font-display">Our Core Values</h2>
            <p className="text-lg text-slate-600 font-light">The principles that guide every line of code we write and every customer we serve.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Trust & Security",
                description: "We handle your business data with the highest level of encryption and privacy standards. Your trust is our most valuable asset.",
                color: "bg-blue-50 text-blue-600"
              },
              {
                icon: Users,
                title: "Human-Centric AI",
                description: "We believe AI should enhance human potential, not replace it. Our agents are designed to feel natural, empathetic, and helpful.",
                color: "bg-purple-50 text-purple-600"
              },
              {
                icon: Zap,
                title: "Relentless Innovation",
                description: "The AI landscape changes daily. We stay at the forefront to ensure our merchants always have the most advanced tools available.",
                color: "bg-orange-50 text-orange-600"
              },
              {
                icon: Globe,
                title: "Local Context",
                description: "We understand the Southeast Asian market. Our AI is optimized for local languages, slang, and business customs.",
                color: "bg-emerald-50 text-emerald-600"
              },
              {
                icon: Target,
                title: "Results Driven",
                description: "We don't care about vanity metrics. We focus on real ROI: leads generated, appointments booked, and sales closed.",
                color: "bg-rose-50 text-rose-600"
              },
              {
                icon: Heart,
                title: "SME Empowerment",
                description: "Every feature we build is designed to give the 'little guy' the same technological advantages as the global giants.",
                color: "bg-indigo-50 text-indigo-600"
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all duration-500 group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 ${value.color}`}>
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 font-display">{value.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section - Dark Theme */}
      <section className="py-32 px-6 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-extrabold mb-10 tracking-tight font-display">Our Vision for 2030</h2>
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed mb-16 font-light">
              "To become the digital backbone for 1 million SMEs across Southeast Asia, enabling a future where every business owner has a world-class AI partner by their side."
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <PrimaryButton className="px-12 py-5 text-[11px] tracking-[0.2em] uppercase">
                Join Our Journey <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-[#0052FF] rounded-lg flex items-center justify-center">
                  <MessageSquare className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tighter text-slate-900 font-display">ChatsHero</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-8">
                Malaysia's No. 1 AI Agent Platform for SMEs. Automate your growth today.
              </p>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Product</h4>
              <ul className="space-y-4">
                <li><Link to="/#features" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Solutions</Link></li>
                <li><Link to="/pricing" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Pricing</Link></li>
                <li><a href="#" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">About Us</Link></li>
                <li><a href="#" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Careers</a></li>
                <li><a href="#" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-6">Legal</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">© 2026 ChatsHero. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors text-[10px] font-bold uppercase tracking-widest">Twitter</a>
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors text-[10px] font-bold uppercase tracking-widest">LinkedIn</a>
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors text-[10px] font-bold uppercase tracking-widest">Instagram</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;

