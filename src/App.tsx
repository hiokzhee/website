/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Zap, 
  Database, 
  Layers, 
  MousePointer2, 
  Globe, 
  Layout, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Menu, 
  X,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Star,
  ChevronRight,
  MessageCircle,
  Send,
  BarChart3,
  ShieldCheck,
  Users,
  Bot,
  Clock,
  Target,
  FileText,
  Calendar,
  Repeat,
  Play,
  Package,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { Routes, Route, Link } from 'react-router-dom';
import TestimonialStrip from './components/TestimonialStrip';
import About from './pages/About';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Login from './pages/Login';

// --- Components ---

const TestimonialCard = ({ name, company, quote, avatar, isHighlighted = false }: { name: string, company: string, quote: string, avatar: string, isHighlighted?: boolean, key?: any }) => (
  <motion.div
    className={`bg-white p-8 rounded-3xl border shadow-sm flex flex-col gap-6 transition-all duration-300 w-full md:w-[400px] shrink-0 ${isHighlighted ? 'border-blue-200 shadow-xl scale-105' : 'border-slate-100 opacity-70'}`}
  >
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
    </div>
    <p className="text-slate-600 leading-relaxed text-sm flex-1">"{quote}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-lg">
        {avatar}
      </div>
      <div>
        <p className="text-sm font-bold text-slate-900">{name}</p>
        <p className="text-xs text-slate-500">{company}</p>
      </div>
    </div>
  </motion.div>
);

const TestimonialCarousel = () => {
  const testimonials = [
    { name: "Sarah Lim", company: "TechFlow Solutions", quote: "ChatsHero transformed our customer support. The AI agents are incredibly smart and reliable.", avatar: "SL" },
    { name: "David Tan", company: "E-Commerce Pro", quote: "We saw a 300% increase in lead qualification. It's the best investment we've made this year.", avatar: "DT" },
    { name: "Emily Wong", company: "Creative Agency", quote: "The integration with our CRM was seamless. Our team saves hours every single day.", avatar: "EW" },
    { name: "John Doe", company: "Retail Hub", quote: "The AI agent handles 90% of our queries. Absolutely game-changing for our small team.", avatar: "JD" },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-24 px-4 overflow-hidden bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex gap-8 items-center py-12"
        animate={{ x: `calc(50% - ${index * 432 + 200}px)` }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} isHighlighted={i === index} />
        ))}
      </motion.div>
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-blue-600 w-6' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

const PrimaryButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`relative overflow-hidden px-6 py-3 bg-[#0052FF] hover:bg-[#1A66FF] text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,82,255,0.4)] hover:shadow-[0_0_40px_rgba(0,82,255,0.8)] hover:-translate-y-1 active:scale-95 group ${className}`}
  >
    <span className="relative z-10 flex items-center justify-center gap-2 w-full">{children}</span>
    {/* Sweeping glare effect */}
    <motion.div
      animate={{ x: ['-300%', '300%'] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
      className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] z-0"
    />
  </button>
);

const SecondaryButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-900 font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:bg-slate-50 active:scale-95 shadow-sm ${className}`}
  >
    {children}
  </button>
);

const FeatureCard = ({ icon: Icon, title, description, image, className = "" }: { icon: any, title: string, description: string, image?: string, className?: string }) => (
  <motion.div 
    whileHover={{ y: -8, backgroundColor: 'rgba(255,255,255,1)' }}
    className={`p-8 glass-card transition-all duration-500 group bg-white shadow-sm border-slate-200 flex flex-col ${className}`}
  >
    {image && (
      <div className="w-full h-40 mb-6 rounded-xl overflow-hidden border border-slate-100 shrink-0">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
      </div>
    )}
    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#0052FF] transition-all duration-500 shadow-sm border border-blue-100 group-hover:border-transparent shrink-0">
      <Icon className="w-6 h-6 text-[#0052FF] group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">{title}</h3>
    <p className="text-slate-600 leading-relaxed text-sm flex-1">{description}</p>
  </motion.div>
);

const SolutionCard = ({ icon: Icon, title, description, bullets, image, imagePosition = 'right', className = "" }: { icon: any, title: string, description: string, bullets: string[], image?: string, imagePosition?: 'left' | 'right', className?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`p-8 md:p-12 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-8 md:gap-16 items-center ${className}`}
  >
    <div className={`flex-1 flex flex-col w-full ${imagePosition === 'left' ? 'md:order-2' : ''}`}>
      <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 border border-blue-100">
        <Icon className="w-7 h-7 text-blue-600" />
      </div>
      <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight font-display">{title}</h3>
      <p className="text-slate-600 leading-relaxed mb-8 text-lg">
        {description}
      </p>
      <div className="flex flex-col gap-3">
        {bullets.map((bullet, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
            <span className="text-sm font-semibold text-slate-700">{bullet}</span>
          </div>
        ))}
      </div>
    </div>
    {image && (
      <div className={`w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden border border-slate-100 shrink-0 ${imagePosition === 'left' ? 'md:order-1' : ''}`}>
        <img src={image} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
    )}
  </motion.div>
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
  plusFeatures?: string[]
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
                <Zap className={`w-5 h-5 shrink-0 mt-0.5 ${isPopular ? 'text-blue-400' : 'text-blue-500'}`} />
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

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{question}</span>
        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-90 text-blue-600' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-slate-500 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IntegrationIcon = ({ icon: Icon, label, color }: { icon: any, label: string, color: string }) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm border border-slate-200 bg-white backdrop-blur-md hover:border-slate-300 transition-all`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</span>
  </div>
);

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'quarterly' | 'annually'>('annually');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-600 selection:bg-blue-500/30 selection:text-slate-900 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="glow-orb glow-blue w-[50%] h-[50%] -top-20 -left-20 opacity-5" />
        <div className="glow-orb glow-purple w-[40%] h-[40%] top-1/2 -right-20 opacity-5" />
        <div className="glow-orb glow-cyan w-[30%] h-[30%] bottom-0 left-1/4 opacity-5" />
      </div>

      {/* Navigation */}
      <header className="fixed top-6 left-0 right-0 z-50 px-6">
        <nav className={`max-w-6xl mx-auto transition-all duration-500 rounded-2xl border ${scrolled ? 'bg-white/80 backdrop-blur-xl border-slate-200 shadow-sm py-3 px-8' : 'bg-transparent border-transparent py-5 px-10'}`}>
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 bg-[#0052FF] rounded-xl flex items-center justify-center shadow-[0_0_10px_rgba(0,82,255,0.2)] group-hover:scale-110 transition-transform">
                <MessageSquare className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900 font-display">ChatsHero</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {[
                { name: 'Solutions', href: '/#features' },
                { name: 'How it Works', href: '/#how-it-works' },
                { name: 'Blog', href: '/blog', isLink: true },
                { name: 'Pricing', href: '/pricing', isLink: true },
                { name: 'About', href: '/about', isLink: true }
              ].map((item) => (
                item.isLink ? (
                  <Link key={item.name} to={item.href} className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors">
                    {item.name}
                  </Link>
                ) : (
                  <a key={item.name} href={item.href} className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors">
                    {item.name}
                  </a>
                )
              ))}
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link to="/login" className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors">Login</Link>
              <PrimaryButton className="py-2.5 px-8 text-[10px] tracking-[0.2em] uppercase rounded-full">GET STARTED</PrimaryButton>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-slate-500" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute top-full left-0 right-0 mt-4 bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden md:hidden"
              >
                <div className="p-8 flex flex-col gap-6">
                  {[
                    { name: 'Solutions', href: '/#features' },
                    { name: 'How it Works', href: '/#how-it-works' },
                    { name: 'Blog', href: '/blog', isLink: true },
                    { name: 'Pricing', href: '/pricing', isLink: true },
                    { name: 'About', href: '/about', isLink: true }
                  ].map((item) => (
                    item.isLink ? (
                      <Link key={item.name} to={item.href} className="text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>
                        {item.name}
                      </Link>
                    ) : (
                      <a key={item.name} href={item.href} className="text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>
                        {item.name}
                      </a>
                    )
                  ))}
                  <hr className="border-slate-100" />
                  <Link to="/login" className="text-lg font-bold text-slate-900" onClick={() => setIsMenuOpen(false)}>Login</Link>
                  <PrimaryButton>GET STARTED</PrimaryButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={
          <>

      {/* Hero Section */}
      <section className="relative pt-48 pb-20 md:pt-60 md:pb-32 px-6 overflow-hidden bg-white">
        {/* Premium AI Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-white" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-50/50 blur-[120px] animate-blob [animation-delay:2s]" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-cyan-50/30 blur-[100px] animate-blob [animation-delay:4s]" />
          
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        </div>

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Premium Announcement Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-100 rounded-full mb-10 shadow-sm">
              <span className="px-2 py-0.5 bg-red-500 text-white text-[9px] font-black rounded-full uppercase tracking-widest">New</span>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">AI Heroes v2.0 is now live</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[1.05] mb-10 tracking-tighter font-display">
              Scale Your Business <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4361ee] via-[#7209b7] to-[#4cc9f0]">With AI Heroes</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-12 max-w-2xl mx-auto font-medium">
              Automate lead generation and customer care with Malaysia's most advanced AI agent platform. Intelligent, reliable, and built for growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <PrimaryButton className="px-10 py-5 text-xs tracking-[0.2em] uppercase rounded-xl">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </PrimaryButton>
              <SecondaryButton className="px-10 py-5 text-xs tracking-[0.2em] uppercase rounded-xl">
                Watch Demo
              </SecondaryButton>
            </div>

            {/* Hero Visual Removed */}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="max-w-7xl mx-auto relative z-10 -mt-8">
          <TestimonialStrip />
        </div>
      </section>

      {/* Features Grid (Bento Style) */}
      <section id="features" className="py-32 md:py-56 px-6 relative overflow-hidden">
        {/* Sweeping Light Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center items-center z-0">
          <motion.div
            animate={{
              x: ['-150vw', '150vw'],
            }}
            transition={{
              duration: 10.5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[300%] w-[420px] bg-gradient-to-r from-transparent via-blue-400/30 via-purple-400/30 via-indigo-400/30 to-transparent blur-[64px] transform rotate-[35deg]"
          />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-indigo-500/10 blur-[120px] -z-10 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-32">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-50 border border-slate-200 text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>Our Expertise</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-10 tracking-tighter font-display">
              AI Solutions Tailored <br />For Your Industry
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-light">
              We don't just build bots; we build intelligent agents that understand your business context and deliver real ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <SolutionCard 
              icon={Clock}
              title="1. AI Auto Reply (24/7)"
              description="Instant, intelligent responses to customer inquiries around the clock. Never miss a message or opportunity."
              image="https://picsum.photos/seed/autoreply/800/500"
              imagePosition="right"
              bullets={[
                "Instant response times",
                "Multi-language support",
                "Handle common FAQs"
              ]}
            />
            <SolutionCard 
              icon={Target}
              title="2. AI Lead Qualification"
              description="Automatically engage and qualify leads based on your specific criteria before handing them to your sales team."
              image="https://picsum.photos/seed/leadqual/800/500"
              imagePosition="left"
              bullets={[
                "Ask qualifying questions",
                "Score leads automatically",
                "Route to correct sales rep"
              ]}
            />
            <SolutionCard 
              icon={Database}
              title="3. AI CRM & Data Capture"
              description="Seamlessly extract customer details from conversations and sync them directly into your CRM system."
              image="https://picsum.photos/seed/crm/800/500"
              imagePosition="right"
              bullets={[
                "Extract names & emails",
                "Sync with HubSpot/Salesforce",
                "Update records in real-time"
              ]}
            />
            <SolutionCard 
              icon={FileText}
              title="4. AI Quotation Flow"
              description="Generate accurate, personalized quotes instantly based on customer requirements and pricing rules."
              image="https://picsum.photos/seed/quote/800/500"
              imagePosition="left"
              bullets={[
                "Dynamic pricing calculation",
                "Instant PDF generation",
                "Send directly via chat"
              ]}
            />
            <SolutionCard 
              icon={Calendar}
              title="5. AI Appointment Booking"
              description="Frictionless scheduling system that checks availability and books meetings directly into your calendar."
              image="https://picsum.photos/seed/booking/800/500"
              imagePosition="right"
              bullets={[
                "Sync with Google Calendar",
                "Timezone detection",
                "Automated reminders"
              ]}
            />
            <SolutionCard 
              icon={Repeat}
              title="6. AI Follow-Up System"
              description="Automated, personalized follow-up sequences to nurture leads and re-engage dormant customers."
              image="https://picsum.photos/seed/followup/800/500"
              imagePosition="left"
              bullets={[
                "Multi-channel sequences",
                "Personalized messaging",
                "Track engagement metrics"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Other Solutions Section */}
      <section className="py-24 px-6 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
        {/* Sweeping Light Effect (Dark Theme) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center items-center z-0">
          <motion.div
            animate={{
              x: ['-200vw', '200vw'],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[300%] w-[800px] bg-gradient-to-r from-transparent via-blue-500/10 via-purple-500/10 via-cyan-500/10 to-transparent blur-[120px] transform rotate-[30deg]"
          />
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none z-0" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>More Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter font-display">
              Other Solutions We Provide
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-light">
              Extend your AI agent's capabilities with our powerful add-ons and integrations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="group cursor-pointer flex flex-col gap-6">
              {/* Cover Photo Part */}
              <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#A78BFA] to-[#6366F1] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                {/* Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative z-10 max-w-[85%]">
                  <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">AI Receipt Scanner</h3>
                  <p className="text-white/90 text-sm leading-snug font-medium">Extract data from receipts and invoices.</p>
                </div>
                
                <img src="https://picsum.photos/seed/receipt/400/300" alt="Receipt Scanner" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
              </div>
              
              {/* Blog Text Part */}
              <div className="flex flex-col gap-4 px-2">
                <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">How AI is Transforming Malaysian SMEs in 2026</h4>
                <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="group cursor-pointer flex flex-col gap-6">
              {/* Cover Photo Part */}
              <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#7DD3FC] to-[#0EA5E9] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                {/* Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative z-10 max-w-[85%]">
                  <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">Pass Data to Shopify</h3>
                  <p className="text-white/90 text-sm leading-snug font-medium">Seamlessly sync orders and inventory.</p>
                </div>
                
                <img src="https://picsum.photos/seed/shopify/400/300" alt="Shopify Sync" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
              </div>
              
              {/* Blog Text Part */}
              <div className="flex flex-col gap-4 px-2">
                <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">5 Ways to Automate Your WhatsApp Business Sales</h4>
                <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} className="group cursor-pointer flex flex-col gap-6">
              {/* Cover Photo Part */}
              <div className="relative h-64 rounded-3xl p-6 overflow-hidden bg-gradient-to-br from-[#F472B6] via-[#FDE047] to-[#6EE7B7] shadow-lg flex flex-col transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl border border-white/10">
                {/* Shine Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="relative z-10 max-w-[85%]">
                  <h3 className="text-xl font-semibold text-white mb-1 leading-tight tracking-tight">Pass Data to Notion</h3>
                  <p className="text-white/90 text-sm leading-snug font-medium">Organize leads and tasks in workspaces.</p>
                </div>
                
                <img src="https://picsum.photos/seed/notion/400/300" alt="Notion Sync" className="absolute -bottom-4 -right-4 w-40 h-40 object-cover rounded-2xl transform group-hover:scale-110 group-hover:-translate-y-2 group-hover:-translate-x-2 transition-all duration-500 shadow-xl border-4 border-white/20" referrerPolicy="no-referrer" />
              </div>
              
              {/* Blog Text Part */}
              <div className="flex flex-col gap-4 px-2">
                <h4 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-400 transition-colors">Case Study: How an Aesthetic Clinic Grew 300% with AI</h4>
                <div className="flex items-center text-xs font-bold text-slate-400 tracking-[0.2em] uppercase group-hover:text-blue-400 transition-colors">
                  Read More <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Integration Section (Solutions) */}
      <section id="solutions" className="py-32 md:py-56 px-6 border-y border-slate-900 overflow-hidden relative bg-slate-950">
        {/* Sweeping Light Effect (Dark Theme) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none flex justify-center items-center z-0">
          <motion.div
            animate={{
              x: ['-200vw', '200vw'],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[300%] w-[1000px] bg-gradient-to-r from-transparent via-indigo-500/10 via-purple-500/10 via-pink-500/10 to-transparent blur-[120px] transform rotate-[35deg]"
          />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-600/10 blur-[150px] -z-10 rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-32">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
              <span>Omnichannel Solutions</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tighter font-display">
              Connect Everywhere. <br />Sell Anywhere.
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed font-light">
              ChatsHero integrates seamlessly with the platforms your customers use every day.
            </p>
          </div>

          <div className="p-12 bg-slate-900/40 backdrop-blur-2xl text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-slate-800 rounded-[3rem]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-6 font-display">One Unified Inbox</h3>
              <p className="text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed">
                Manage all your customer interactions from a single, powerful dashboard. Our AI seamlessly handles conversations across every major platform simultaneously.
              </p>
              
              <div className="relative w-full max-w-4xl mx-auto h-[350px] md:h-[450px] mt-16 mb-8">
                {(() => {
                  const platforms = [
                    { name: 'Messenger', imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/be/Facebook_Messenger_logo_2020.svg', color: '#00B2FF', x: '10%', y: '60%', delay: 0.2 },
                    { name: 'Telegram', imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg', color: '#0088cc', x: '22%', y: '75%', delay: 1.5 },
                    { name: 'Instagram', imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg', color: '#E4405F', x: '36%', y: '88%', delay: 0.8 },
                    { name: 'WhatsApp', imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg', color: '#25D366', x: '50%', y: '95%', delay: 2.1 },
                    { name: 'Facebook', imgUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg', color: '#1877F2', x: '64%', y: '88%', delay: 0.5 },
                    { name: 'TikTok', imgUrl: 'https://img.icons8.com/color/512/tiktok.png', color: '#000000', x: '78%', y: '75%', delay: 1.8 },
                    { name: 'WeChat', imgUrl: 'https://img.icons8.com/color/512/wechat.png', color: '#07C160', x: '90%', y: '60%', delay: 1.1 }
                  ];

                  return (
                    <>
                      {/* SVG Connecting Lines & Animated Dots */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                        {platforms.map((p, i) => (
                          <g key={`line-${i}`}>
                            <line 
                              x1="50%" y1="30%" x2={p.x} y2={p.y} 
                              stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" 
                              className="opacity-40"
                            />
                            <motion.circle 
                              r="4" 
                              fill="#fff"
                              className="drop-shadow-[0_0_8px_rgba(255,255,255,1)]"
                              initial={{ cx: p.x, cy: p.y, opacity: 0 }}
                              animate={{ 
                                cx: [p.x, '50%'],
                                cy: [p.y, '30%'],
                                opacity: [0, 1, 1, 0]
                              }}
                              transition={{ 
                                duration: 2.5, 
                                repeat: Infinity, 
                                delay: p.delay, 
                                ease: "easeInOut" 
                              }}
                            />
                            <circle cx={p.x} cy={p.y} r="3" fill="#475569" />
                          </g>
                        ))}
                      </svg>

                      {/* Center Logo */}
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, type: "spring" }}
                        className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        <div className="relative group cursor-pointer">
                          <div className="absolute inset-0 bg-blue-500 blur-[50px] opacity-80 group-hover:opacity-100 transition-opacity duration-500 scale-150" />
                          <div className="absolute inset-0 bg-white blur-[20px] opacity-60 scale-110" />
                          <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl md:rounded-[2rem] flex items-center justify-center shadow-[0_0_40px_rgba(0,82,255,0.8)] relative z-10 border border-white/50">
                            <span className="text-4xl md:text-6xl font-black text-[#0052FF] tracking-tighter font-display">CH</span>
                          </div>
                        </div>
                      </motion.div>

                      {/* Platform Icons */}
                      {platforms.map((platform, i) => (
                        <motion.div 
                          key={platform.name}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 + 0.5, type: "spring", stiffness: 200, damping: 20 }}
                          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                          style={{ left: platform.x, top: platform.y }}
                        >
                          <div className="relative group cursor-pointer flex flex-col items-center">
                            <div className="absolute inset-0 blur-[20px] opacity-0 group-hover:opacity-60 transition-opacity duration-300 scale-150" style={{ backgroundColor: platform.color }} />
                            <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl relative z-10 border border-slate-200 group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                              <img src={platform.imgUrl} alt={platform.name} className="w-7 h-7 md:w-10 md:h-10 object-contain" referrerPolicy="no-referrer" />
                            </div>
                            <div className="absolute top-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                              <span className="px-3 py-1.5 bg-slate-800 text-white text-[10px] font-bold rounded-lg whitespace-nowrap shadow-xl border border-slate-700">
                                {platform.name}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-32 px-6 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter font-display leading-[1.1]">
                Proven results from <br />businesses like yours
              </h2>
            </div>
            <div className="flex gap-4">
              <button className="p-4 rounded-full border border-slate-800 text-white hover:bg-white/10 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
              <button className="p-4 rounded-full border border-slate-800 text-white hover:bg-white/10 transition-colors">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Stats */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative p-10 bg-[#0F172A] rounded-[2.5rem] border border-slate-800 overflow-hidden flex flex-col justify-between min-h-[450px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Animated Border Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 p-[1px] rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%]"
                />
                <div className="absolute inset-[1px] bg-[#0F172A] rounded-[2.45rem]" />
              </div>

              <div className="relative z-10 space-y-12">
                <div>
                  <div className="text-6xl font-black text-white mb-2 tracking-tighter">60%</div>
                  <div className="text-slate-400 font-medium text-sm uppercase tracking-widest">faster sales cycle</div>
                </div>
                <div>
                  <div className="text-6xl font-black text-white mb-2 tracking-tighter">81%</div>
                  <div className="text-slate-400 font-medium text-sm uppercase tracking-widest leading-tight">conversion rate with <br />AI Agents</div>
                </div>
                <div>
                  <div className="text-6xl font-black text-white mb-2 tracking-tighter">42.5x</div>
                  <div className="text-slate-400 font-medium text-sm uppercase tracking-widest">more ROI</div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: ParcelDaily */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-800 min-h-[450px]"
            >
              <img src="https://picsum.photos/seed/parcel/800/1000" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Animated Border Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 p-[1px] rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%]"
                />
                <div className="absolute inset-[1px] bg-black/80 rounded-[2.45rem]" />
                <img src="https://picsum.photos/seed/parcel/800/1000" className="absolute inset-[1px] w-[calc(100%-2px)] h-[calc(100%-2px)] object-cover opacity-50 rounded-[2.45rem]" referrerPolicy="no-referrer" />
                <div className="absolute inset-[1px] bg-gradient-to-t from-black via-black/40 to-transparent rounded-[2.45rem]" />
              </div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div className="w-full">
                   <div className="flex items-center gap-2">
                     <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                       <Package className="w-6 h-6 text-black" />
                     </div>
                     <div className="text-white font-black text-xl tracking-tighter uppercase">PARCELDAILY</div>
                   </div>
                </div>
                <p className="text-white font-bold text-xl leading-tight">
                  ParcelDaily Boosts Ad Conversions by 60% with Meta's CAPI + Respond.io
                </p>
              </div>
            </motion.div>

            {/* Card 3: Diskat */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-800 min-h-[450px]"
            >
              <img src="https://picsum.photos/seed/diskat/800/1000" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Animated Border Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 p-[1px] rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%]"
                />
                <div className="absolute inset-[1px] bg-black/80 rounded-[2.45rem]" />
                <img src="https://picsum.photos/seed/diskat/800/1000" className="absolute inset-[1px] w-[calc(100%-2px)] h-[calc(100%-2px)] object-cover opacity-50 rounded-[2.45rem]" referrerPolicy="no-referrer" />
                <div className="absolute inset-[1px] bg-gradient-to-t from-black via-black/40 to-transparent rounded-[2.45rem]" />
              </div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div className="w-full">
                   <div className="flex items-center gap-2">
                     <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                       <Building2 className="w-6 h-6 text-black" />
                     </div>
                     <div className="text-white font-black text-2xl tracking-tighter lowercase">diskat</div>
                   </div>
                </div>
                <p className="text-white font-bold text-xl leading-tight">
                  Diskat Automates Sales with AI Agents for an 80% Conversion Rate
                </p>
              </div>
            </motion.div>

            {/* Card 4: Only Tourism */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-800 min-h-[450px]"
            >
              <img src="https://picsum.photos/seed/tourism/800/1000" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Animated Border Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 p-[1px] rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%]"
                />
                <div className="absolute inset-[1px] bg-black/80 rounded-[2.45rem]" />
                <img src="https://picsum.photos/seed/tourism/800/1000" className="absolute inset-[1px] w-[calc(100%-2px)] h-[calc(100%-2px)] object-cover opacity-50 rounded-[2.45rem]" referrerPolicy="no-referrer" />
                <div className="absolute inset-[1px] bg-gradient-to-t from-black via-black/40 to-transparent rounded-[2.45rem]" />
              </div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                <div className="w-full">
                   <div className="flex items-center gap-2">
                     <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                       <Globe className="w-6 h-6 text-black" />
                     </div>
                     <div className="text-white font-black text-xl tracking-tighter">OnlyTourism</div>
                   </div>
                </div>
                <p className="text-white font-bold text-xl leading-tight">
                  Only Tourism Automates Visa Inquiries with AI Agent
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial / Stats Section (Dark Theme) */}
      <section className="py-32 md:py-40 px-6 bg-[#0B1120] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            {/* Left/Top Column: Content & Stats */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <div className="flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-6 h-6 fill-[#0052FF] text-[#0052FF]" />
                  ))}
                </div>
                <h2 className="text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold mb-8 leading-[1.1] tracking-tight text-white font-display">
                  With ChatsHero, <br/>sales growth has <br/>skyrocketed by <span className="text-[#0052FF]">300%</span>
                </h2>
                <p className="text-xl text-slate-400 leading-relaxed font-light max-w-lg">
                  "Our AI Agent is the top choice in Malaysia, delivering successful results for aesthetic clinics, car manufacturers, and SMEs."
                </p>
              </div>
              
              {/* ChatsHero Team Card */}
              <div className="flex items-center gap-5 p-6 bg-[#1E293B]/50 rounded-2xl border border-slate-700/50 shadow-sm w-fit">
                <div className="w-14 h-14 rounded-xl bg-[#0052FF] flex items-center justify-center font-bold text-xl text-white shadow-sm">
                  CH
                </div>
                <div>
                  <p className="font-bold text-lg text-white">ChatsHero Team</p>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">FOUNDED IN 2022</p>
                </div>
              </div>
              
              {/* Google Reviews */}
              <div className="flex items-center gap-4 p-6 bg-[#1E293B]/50 rounded-2xl border border-slate-700/50 shadow-sm w-fit">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4].map((i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                  <Star className="w-5 h-5 fill-yellow-400/50 text-yellow-400/50" />
                </div>
                <div>
                  <p className="font-bold text-lg text-white">4.6 Google Reviews</p>
                </div>
              </div>
            </div>

            {/* Right Column: Massive Video Display */}
            <div className="lg:col-span-7">
              <div className="relative rounded-[3rem] overflow-hidden border border-slate-700/50 aspect-[4/5] lg:aspect-auto lg:h-[800px] group cursor-pointer bg-slate-900 shadow-[0_0_100px_rgba(0,82,255,0.2)]">
                <img 
                  src="https://picsum.photos/seed/chatshero-video-large/1200/1600" 
                  alt="Video Thumbnail" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-60" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#0052FF] blur-[60px] opacity-50 group-hover:opacity-80 transition-opacity duration-500 scale-150" />
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-2xl relative z-10 group-hover:scale-110 transition-transform duration-500">
                      <Play className="w-8 h-8 md:w-10 md:h-10 text-[#0052FF] ml-1.5" fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Video Info Overlay */}
                <div className="absolute bottom-12 left-12 right-12 z-20">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="px-4 py-2 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                      Success Story
                    </div>
                    <div className="px-4 py-2 bg-blue-500/20 backdrop-blur-xl rounded-full border border-blue-500/30 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                      4:20 MIN
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display leading-tight">
                    How ChatsHero Transformed <br />Customer Service for SMEs
                  </h3>
                  <p className="text-slate-300 text-lg font-light max-w-md">
                    Watch how our AI Agent handles 10,000+ queries daily with 98% accuracy.
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-12 right-12">
                   <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-32 md:py-56 px-6 relative overflow-hidden bg-slate-50">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-10 tracking-tighter font-display">
              We Setup For You <br />In 3 Simple Steps
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-light">
              We handle the heavy lifting. Our concierge onboarding ensures your AI is perfectly tailored to your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent -z-10" />
            
            {[
              {
                step: '01',
                title: 'Consultation & Strategy',
                description: 'We analyze your business needs, customer journey, and design the perfect AI workflow for your brand.',
                icon: Database
              },
              {
                step: '02',
                title: 'Custom AI Training',
                description: 'Our team trains the AI on your data, FAQs, and brand voice to ensure accurate and personalized responses.',
                icon: Bot
              },
              {
                step: '03',
                title: 'Launch & Optimization',
                description: 'We deploy the agent across your channels and continuously optimize its performance for maximum ROI.',
                icon: Zap
              }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#0052FF] transition-all duration-500 border border-slate-200 shadow-sm">
                  <item.icon className="w-10 h-10 text-[#0052FF] group-hover:text-white transition-colors" />
                </div>
                <div className="absolute -top-4 -left-4 text-6xl font-black text-slate-200 font-display -z-10">{item.step}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Teaser Section */}
      <section className="py-32 md:py-56 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white aspect-[4/5]">
                <img 
                  src="https://picsum.photos/seed/chatshero-office/800/1000" 
                  alt="ChatsHero Office" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-10 -right-10 bg-[#0052FF] p-10 rounded-3xl shadow-2xl text-white max-w-[280px] hidden md:block z-20">
                <p className="text-5xl font-black mb-2 tracking-tighter">#1</p>
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">AI Platform in Malaysia</p>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-sm font-medium leading-relaxed italic">"Our mission is to empower every SME with the power of AI."</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 text-blue-600 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8">
                <span>Who We Are</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-10 tracking-tighter font-display">
                Driven by Innovation, <br />Built for Growth.
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed mb-8 font-light">
                Founded in 2022, ChatsHero was built with a single goal: to level the playing field for SMEs in Southeast Asia.
              </p>
              <p className="text-lg text-slate-500 leading-relaxed mb-12">
                We combine cutting-edge large language models with deep local business insights to create AI agents that don't just chat—they convert. Our team of experts in Kuala Lumpur is dedicated to your success.
              </p>
              <Link to="/about">
                <SecondaryButton className="px-10 py-4 text-[11px] tracking-[0.2em] uppercase group">
                  Learn More About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </SecondaryButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-32 md:py-56 px-6 bg-white border-y border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8 tracking-tighter font-display">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-600 font-light">
              Everything you need to know about ChatsHero AI Agents.
            </p>
          </div>
          <div className="glass-card p-8 md:p-12 bg-slate-50 shadow-sm border-slate-200">
            <FAQItem 
              question="What is an AI Agent?"
              answer="An AI Agent is an intelligent software that can understand natural language, learn from your business data, and perform tasks like answering customer queries, booking appointments, and qualifying leads automatically."
            />
            <FAQItem 
              question="Which platforms do you support?"
              answer="ChatsHero supports WhatsApp, Facebook Messenger, Instagram DM, and Email. We are constantly adding more integrations to help you reach customers wherever they are."
            />
            <FAQItem 
              question="Is my data secure?"
              answer="Yes, we use bank-grade encryption and follow strict data protection protocols. Your business data is used only to train your specific AI agent and is never shared with third parties."
            />
            <FAQItem 
              question="Do I need coding skills?"
              answer="Not at all! Our visual builder is designed for non-technical users. You can launch your AI agent in minutes using our intuitive drag-and-drop interface."
            />
            <FAQItem 
              question="Can I train the AI with my own documents?"
              answer="Absolutely. You can upload PDFs, text files, or provide website URLs. Our AI will analyze this information and use it to provide accurate, brand-specific responses."
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 md:py-56 px-6 relative">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-[#0052FF] to-indigo-600 rounded-[3rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-2xl border border-blue-400">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-white/20 blur-[100px] rounded-full" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-blue-300/20 blur-[100px] rounded-full" />
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-8xl font-extrabold mb-10 tracking-tighter font-display text-white">
              Ready to Meet <br />Your AI Hero?
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-16 max-w-3xl mx-auto leading-relaxed font-light">
              Join 10,000+ merchants across Southeast Asia who are scaling their businesses with Malaysia's No. 1 AI Agent Platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button className="px-14 py-6 bg-white text-[#0052FF] font-black rounded-2xl hover:bg-blue-50 transition-all shadow-xl active:scale-95 tracking-[0.2em] uppercase text-xs">
                Get Started Now
              </button>
              <button className="px-14 py-6 bg-white/10 text-white font-black rounded-2xl border border-white/20 hover:bg-white/20 transition-all active:scale-95 tracking-[0.2em] uppercase text-xs backdrop-blur-md">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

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
              <h3 className="text-xl font-bold mb-6 text-slate-900 font-display">Subscribe to our monthly newsletter</h3>
              <p className="text-slate-600 mb-10 max-w-md text-sm leading-relaxed">
                Empowering businesses with Malaysia's No. 1 AI Agent. We prioritize client care and lasting relationships.
              </p>
              <div className="flex gap-3 max-w-md">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-6 py-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-900 text-sm shadow-sm"
                />
                <button className="px-8 py-4 bg-[#0052FF] text-white font-black rounded-xl hover:bg-blue-600 transition-all text-[10px] tracking-widest uppercase shadow-sm">
                  Subscribe
                </button>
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
              <div className="flex gap-4 mt-12">
                <a href="#" className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0052FF] hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0052FF] hover:border-blue-200 hover:bg-blue-50 transition-all shadow-sm">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-bold text-slate-900 mb-8 uppercase tracking-[0.3em] text-[10px]">Quick Links</h4>
              <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                {[
                  { name: 'TERMS AND SERVICES', href: '#' },
                  { name: 'PRIVACY POLICY', href: '#' },
                  { name: 'PRICING', href: '/pricing', isLink: true },
                  { name: 'BLOG', href: '/blog', isLink: true },
                  { name: 'DOCUMENTATION', href: '#' },
                  { name: 'ABOUT US', href: '/about', isLink: true },
                  { name: 'CAREERS', href: '#' }
                ].map((link) => (
                  link.isLink ? (
                    <Link key={link.name} to={link.href} className="text-slate-600 hover:text-[#0052FF] transition-colors text-[10px] font-bold tracking-[0.2em] flex items-center gap-3">
                      <ChevronRight className="w-3 h-3 text-blue-500" />
                      {link.name}
                    </Link>
                  ) : (
                    <a key={link.name} href={link.href} className="text-slate-600 hover:text-[#0052FF] transition-colors text-[10px] font-bold tracking-[0.2em] flex items-center gap-3">
                      <ChevronRight className="w-3 h-3 text-blue-500" />
                      {link.name}
                    </a>
                  )
                ))}
              </div>
            </div>
          </div>

          <div className="pt-16 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-slate-500 text-xs font-medium">© 2026 ChatsHero. All rights reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="text-slate-500 hover:text-slate-900 text-xs font-medium transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-900 text-xs font-medium transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {/* Floating WhatsApp Button */}
      <a 
        href="#" 
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50 group border border-green-500"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 px-3 py-1 bg-white text-slate-900 text-xs font-bold rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-200">
          Chat with us
        </span>
      </a>
    </div>
  );
}
