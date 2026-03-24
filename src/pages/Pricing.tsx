import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, MessageSquare, Menu, X, Mail, MapPin, Facebook, Instagram, ChevronRight, Zap, ShieldCheck, Headphones, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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

const PricingCard = ({ 
  title, 
  price, 
  features, 
  isPopular = false, 
  tag, 
  subtext,
  plusFeatures = []
}: { 
  title: string, 
  price: string, 
  features: string[], 
  isPopular?: boolean,
  tag?: string,
  subtext?: string,
  plusFeatures?: string[],
  key?: number | string
}) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className={`p-8 rounded-[2.5rem] border transition-all duration-500 flex flex-col h-full relative ${isPopular ? 'bg-slate-900 border-slate-800 shadow-2xl scale-105 z-10' : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xl'}`}
  >
    {tag && (
      <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${isPopular ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white'}`}>
        {tag}
      </div>
    )}
    
    <div className="mb-8">
      <h3 className={`text-4xl font-black mb-4 font-display ${isPopular ? 'text-white' : 'text-slate-900'}`}>{title}</h3>
      <div className="flex items-baseline gap-1 mb-2">
        <span className={`text-6xl font-black tracking-tighter ${isPopular ? 'text-white' : 'text-slate-900'}`}>{price}</span>
        <span className={`text-sm font-medium ${isPopular ? 'text-slate-400' : 'text-slate-500'}`}>/mo</span>
      </div>
      {subtext && <p className={`text-xs font-bold uppercase tracking-wider ${isPopular ? 'text-blue-400' : 'text-blue-600'}`}>{subtext}</p>}
    </div>

    <div className="space-y-6 mb-10 flex-1">
      <div>
        <p className={`text-xs font-black uppercase tracking-[0.2em] mb-4 ${isPopular ? 'text-slate-500' : 'text-slate-400'}`}>What's included:</p>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-base">
              <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${isPopular ? 'text-blue-500' : 'text-[#0052FF]'}`} />
              <span className={isPopular ? 'text-slate-300' : 'text-slate-600'}>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {plusFeatures.length > 0 && (
        <div>
          <p className={`text-xs font-black uppercase tracking-[0.2em] mb-4 ${isPopular ? 'text-slate-500' : 'text-slate-400'}`}>Plus:</p>
          <ul className="space-y-3">
            {plusFeatures.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 text-base">
                <Sparkles className={`w-5 h-5 shrink-0 mt-0.5 ${isPopular ? 'text-blue-400' : 'text-blue-500'}`} />
                <span className={isPopular ? 'text-slate-300 font-medium' : 'text-slate-600 font-medium'}>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>

    <button className={`w-full py-4 rounded-2xl font-black text-sm tracking-[0.2em] uppercase transition-all active:scale-95 ${isPopular ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)]' : 'bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200'}`}>
      Choose Plan
    </button>
  </motion.div>
);

export default function Pricing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'quarterly' | 'annually'>('annually');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const plans = [
    {
      title: "Starter",
      tag: "Small Business",
      price: billingCycle === 'annually' ? "RM 355" : "RM 400",
      subtext: billingCycle === 'annually' ? "Billed Annually" : "Billed Quarterly",
      features: [
        "1 Bots",
        "1000 contacts",
        "5 login users",
        "Unlimited Automations",
        "Unlimited Conversation",
        "Access all Pro features",
        "Video and documentation provided",
        "Free Basic Chatbot Templates"
      ]
    },
    {
      title: "Growth",
      tag: "Limited Time Offer!",
      isPopular: true,
      price: billingCycle === 'annually' ? "RM 625" : "RM 700",
      subtext: billingCycle === 'annually' ? "Billed Annually" : "Billed Quarterly",
      features: [
        "3 Bots",
        "3000 contacts",
        "5 login users"
      ],
      plusFeatures: [
        "Everything in Starter Plan",
        billingCycle === 'annually' ? "Free Premium AI Templates" : "Premium AI Templates available"
      ]
    },
    {
      title: "Advanced",
      tag: "Enterprise Choose This!",
      price: billingCycle === 'annually' ? "RM 1885" : "RM 2110",
      subtext: billingCycle === 'annually' ? "Billed Annually" : "Billed Quarterly",
      features: [
        "5 Bots",
        "50000 contacts",
        "10 login users"
      ],
      plusFeatures: [
        "Everything in Growth Plan",
        "Priority Live Support"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-600 selection:bg-blue-500/30 selection:text-slate-900 overflow-x-hidden">
      <main className="pt-48 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 text-[#0052FF] text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>Flexible Plans</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-10 tracking-tighter font-display">
              Simple Pricing for <br />Every Business
            </h2>
            
            {/* Pricing Toggle */}
            <div className="flex items-center justify-center gap-4 mt-12">
              <span className={`text-xs font-bold uppercase tracking-widest ${billingCycle === 'quarterly' ? 'text-slate-900' : 'text-slate-400'}`}>Quarterly</span>
              <button 
                onClick={() => setBillingCycle(billingCycle === 'quarterly' ? 'annually' : 'quarterly')}
                className="w-16 h-8 bg-slate-100 rounded-full p-1 relative transition-colors hover:bg-slate-200"
              >
                <motion.div 
                  animate={{ x: billingCycle === 'annually' ? 32 : 0 }}
                  className="w-6 h-6 bg-[#0052FF] rounded-full shadow-md"
                />
              </button>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold uppercase tracking-widest ${billingCycle === 'annually' ? 'text-slate-900' : 'text-slate-400'}`}>Annually</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] font-black rounded-md uppercase">Save 15%</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {plans.map((plan, i) => (
              <PricingCard key={i} {...plan} />
            ))}
          </div>

          {/* Add-on Section */}
          <div className="mt-24 max-w-4xl mx-auto">
            <div className="p-1 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-[2.5rem] shadow-2xl">
              <div className="bg-white rounded-[2.4rem] p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-50 border border-purple-100 text-purple-600 text-[9px] font-black tracking-[0.2em] uppercase rounded-full mb-6">
                    <span>Add-on Plan</span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 font-display">Priority Support & <br/>Strategic Consulting</h3>
                  <p className="text-slate-500 leading-relaxed max-w-md">
                    Get a dedicated account manager and monthly strategic sessions to maximize your AI agent's performance and conversion rates.
                  </p>
                </div>
                <div className="text-center md:text-right shrink-0">
                  <div className="mb-6">
                    <span className="text-5xl font-black text-slate-900 tracking-tighter">$499</span>
                    <span className="text-slate-400 font-bold ml-1">/month</span>
                  </div>
                  <button className="px-10 py-4 bg-slate-900 text-white font-black text-xs tracking-[0.2em] uppercase rounded-2xl hover:bg-black transition-all active:scale-95 shadow-xl">
                    Add to Plan
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Solution Section */}
          <div className="mt-32 p-12 bg-slate-50 rounded-[3rem] border border-slate-200">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-6 font-display">Need a custom solution?</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  We provide tailored AI solutions for large enterprises with specific requirements, high volume needs, and custom integration requests.
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0052FF]" />
                    <span className="text-slate-700 font-medium">Custom AI Model Training</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0052FF]" />
                    <span className="text-slate-700 font-medium">On-premise Deployment Options</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0052FF]" />
                    <span className="text-slate-700 font-medium">Dedicated Support Team</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                <h4 className="text-xl font-bold text-slate-900 mb-6">Contact Sales</h4>
                <form className="space-y-4">
                  <input type="text" placeholder="Full Name" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  <input type="email" placeholder="Work Email" className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  <textarea placeholder="Tell us about your needs" rows={4} className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                  <PrimaryButton className="w-full py-4">Send Request</PrimaryButton>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white pt-32 pb-16 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-20 mb-32">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-[#0052FF] rounded-xl flex items-center justify-center shadow-lg">
                  <MessageSquare className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black text-slate-900 font-display">ChatsHero</span>
              </div>
              <p className="text-slate-600 mb-10 max-w-md text-sm leading-relaxed">
                Empowering businesses with Malaysia's No. 1 AI Agent. We prioritize client care and lasting relationships.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0052FF] hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0052FF] hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-bold text-slate-900 mb-8 uppercase tracking-[0.3em] text-[10px]">Contact Us</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-slate-600 text-sm">
                  <Mail className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                  <span>support@chatshero.com</span>
                </li>
                <li className="flex items-start gap-4 text-slate-600 text-sm">
                  <MapPin className="w-5 h-5 text-[#0052FF] shrink-0 mt-0.5" />
                  <span>600 B Street Suite 300 <br />San Diego, CA 92101</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-bold text-slate-900 mb-8 uppercase tracking-[0.3em] text-[10px]">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                <Link to="/pricing" className="text-slate-600 hover:text-[#0052FF] transition-colors text-[10px] font-bold tracking-[0.2em] flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  PRICING
                </Link>
                <Link to="/about" className="text-slate-600 hover:text-[#0052FF] transition-colors text-[10px] font-bold tracking-[0.2em] flex items-center gap-3">
                  <ChevronRight className="w-3 h-3 text-blue-500" />
                  ABOUT US
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-16 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-500 text-xs font-medium">© 2026 ChatsHero. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

