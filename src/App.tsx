/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  Github, 
  Check, 
  Download, 
  Layout, 
  PenTool, 
  ShieldCheck, 
  Zap, 
  Globe, 
  Laptop, 
  Smartphone,
  Menu,
  X,
  Type,
  Bold,
  Italic,
  AlignLeft,
  Circle
} from "lucide-react";
import { useState } from "react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const ScribblitLogo = ({ className = "" }: { className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`} id="logo-container">
    <div className="absolute inset-0 bg-black rounded-lg transform rotate-6 scale-90 opacity-20" />
    <div className="relative w-full h-full bg-black rounded-lg flex items-center justify-center text-white">
      <Type size={20} strokeWidth={2.5} />
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-black font-sans selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFCFB]/80 backdrop-blur-xl border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <ScribblitLogo className="w-9 h-9 transition-transform group-hover:scale-110" />
            <span className="font-display font-bold text-2xl tracking-tighter uppercase">Scribblit</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {["Product", "Features", "Pricing", "Enterprise"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
                id={`nav-link-${item.toLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium hover:text-gray-600 transition-colors" id="btn-login">Login</button>
            <button className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-lg shadow-black/5" id="btn-signup">
              Start Free Trial
            </button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} id="mobile-menu-toggle">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-xl"
            id="mobile-nav-panel"
          >
            {["Product", "Features", "Pricing", "Enterprise"].map((item) => (
              <a key={item} href="#" className="text-lg font-medium text-gray-800">{item}</a>
            ))}
            <hr className="border-gray-50" />
            <button className="w-full bg-black text-white py-4 rounded-xl font-medium">Start Free Trial</button>
          </motion.div>
        )}
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32">
          <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <motion.div 
              {...fadeIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-black/5 border border-black/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-black/60 mb-12"
              id="hero-badge"
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              Empowering 100K+ Minds
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-7xl md:text-[11vw] font-display font-medium tracking-[-0.04em] mb-12 max-w-full mx-auto leading-[0.8] uppercase flex flex-col items-center"
              id="hero-title"
            >
              <span>Ideas.</span>
              <span className="text-black/20">Notes.</span>
              <span>Clarity.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-500 max-w-xl mx-auto mb-12 leading-relaxed font-sans"
              id="hero-subtitle"
            >
              A high-performance workspace designed for elite thinkers. 
              Capture inspiration at the speed of thought.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-6 mb-24"
              id="hero-ctas"
            >
              <button className="px-10 py-5 bg-black text-white rounded-full flex items-center gap-3 hover:bg-black/90 hover:scale-[1.02] active:scale-[0.98] transition-all font-bold text-base tracking-tight shadow-2xl shadow-black/20 group">
                Download for Playstore
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 bg-white border border-black/5 rounded-full hover:bg-black/5 transition-all font-bold text-base tracking-tight">
                Explore Pro Features
              </button>
            </motion.div>

            {/* Illustration Area */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative max-w-6xl mx-auto rounded-[60px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] bg-black"
              id="hero-image-container"
            >
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                alt="Abstract art" 
                className="w-full h-[600px] object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
                id="hero-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-12 md:p-20 text-left">
                <div className="text-white max-w-2xl">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4">The core engine</div>
                  <h3 className="text-4xl md:text-6xl font-display font-medium leading-none mb-6">Designed for<br />high-bandwidth thinking.</h3>
                  <p className="text-white/40 text-sm md:text-base leading-relaxed">Scribbit processes your raw thoughts into actionable structure, allowing you to focus on what matters most.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Background shapes */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-50/30 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-50/30 rounded-full blur-3xl -z-10" />
        </section>

        {/* Trust Bar */}
        <section className="py-12 border-y border-gray-50 overflow-hidden bg-gray-50/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-4 text-gray-400 font-medium text-sm">
              <div className="flex items-center gap-2"><Circle size={8} /> No Setup Fee</div>
              <div className="flex items-center gap-2"><ShieldCheck size={18} /> 100% Legal Compliance</div>
              <div className="flex items-center gap-2"><Zap size={18} /> 80%+ Reduced Abuse</div>
              <div className="flex items-center gap-2"><Circle size={8} /> Cancel Anytime</div>
            </div>
          </div>
        </section>

        {/* Editor Mock Feature */}
        <section className="py-32" id="features">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div {...fadeIn}>
                <h2 className="text-4xl md:text-5xl font-display font-medium leading-tight mb-6">
                  Notes that work the<br />way you think.
                </h2>
                <p className="text-lg text-gray-500 max-w-lg mb-8 leading-relaxed">
                  Notes shouldn't feel messy or scattered. With Scribblit, every thought flows 
                  into an organized system that adapts to your style and keeps you focused.
                </p>
                <div className="space-y-4">
                  {[
                    "Intuitive block-based editing",
                    "Customizable workspace templates",
                    "Real-time cross-device sync"
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-[#0A0A0A] rounded-[48px] p-1.5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] relative group overflow-hidden"
                id="editor-mock"
              >
                <div className="bg-[#141414] rounded-[42px] p-10 min-h-[500px] border border-white/5 relative">
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex gap-4 items-center">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
                      </div>
                      <div className="w-[1px] h-4 bg-white/10 mx-2" />
                      <span className="text-[10px] font-mono tracking-widest text-white/30 uppercase">Workspace / Scribbit_v2</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/40">
                      <Zap size={14} />
                      <div className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono border border-white/10 text-white/60">LIVE SYNC</div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="h-0.5 bg-white/10 w-full rounded-full" />
                      <div className="h-0.5 bg-white/10 w-4/5 rounded-full" />
                      <div className="h-0.5 bg-white/10 w-full rounded-full opacity-50" />
                    </div>
                    
                    <div className="py-10">
                      <div className="h-10 bg-white/5 w-1/3 rounded-lg border border-white/10 mb-6 flex items-center px-4">
                        <span className="text-xs font-mono text-white/40 italic">Thinking...</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-24 bg-white/5 rounded-2xl border border-white/5 p-4 flex flex-col justify-between">
                          <div className="w-6 h-6 rounded-full bg-white/10" />
                          <div className="h-1 bg-white/20 w-full rounded" />
                        </div>
                        <div className="h-24 bg-white/5 rounded-2xl border border-white/5 p-4 flex flex-col justify-between">
                          <div className="w-6 h-6 rounded-full bg-white/10" />
                          <div className="h-1 bg-white/20 w-4/5 rounded" />
                        </div>
                        <div className="h-24 bg-white border border-white rounded-2xl p-4 flex flex-col justify-between shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                          <div className="w-6 h-6 rounded-full bg-black" />
                          <div className="h-1 bg-black w-3/4 rounded" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  className="absolute bottom-10 left-10 right-10 bg-white shadow-2xl rounded-3xl p-6 flex items-center justify-between border border-black/5"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white">
                      <Zap size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-black/40">Efficiency Score</div>
                      <div className="text-lg font-bold">98.4%</div>
                    </div>
                  </div>
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="avatar" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-40 bg-white relative overflow-hidden border-t border-black/5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:64px_64px]" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-24"
              id="platform-header"
            >
              <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tight mb-8 leading-[0.8] uppercase">
                Synchronized<br />Intelligence.
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto text-lg leading-relaxed">
                Experience the same powerful interface across all your devices. 
                Always ready, always fast.
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
              id="platform-grid"
            >
              {[
                { title: "Android", icon: <Smartphone />, color: "bg-black text-white", desc: "Native App Development" },
                { title: "iOS", icon: <Smartphone />, color: "bg-black text-white", desc: "Premium Experience" },
                { title: "Desktop", icon: <Laptop />, color: "bg-black text-white", desc: "Ultra Power User" },
                { title: "Web", icon: <Globe />, color: "bg-black text-white", desc: "Cloud Access" }
              ].map((platform) => (
                <motion.div 
                  key={platform.title}
                  variants={fadeIn}
                  whileHover={{ y: -8 }}
                  className="bg-[#F9F8F6] p-10 rounded-[32px] border border-black/5 hover:border-black/20 hover:shadow-2xl hover:shadow-black/5 transition-all h-[440px] flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-14 h-14 ${platform.color} rounded-2xl flex items-center justify-center mb-8 shadow-xl shadow-black/10`}>
                      {platform.icon}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-2">Available for</div>
                    <h3 className="text-2xl font-display font-bold leading-tight mb-4">{platform.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{platform.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest group cursor-pointer">
                    Install Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-40 bg-[#FDFCFB]" id="pricing">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div {...fadeIn} className="text-center mb-24">
              <h2 className="text-5xl md:text-8xl font-display font-medium mb-8 leading-[0.85] uppercase tracking-tighter">Choose your<br />power level.</h2>
              <p className="text-gray-500 max-w-xl mx-auto text-lg leading-relaxed">
                Simple, transparent pricing for teams and thinkers of all sizes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              {/* Free */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-12 rounded-[48px] border border-black/5 text-left flex flex-col justify-between h-[600px]"
                id="price-free"
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-8 font-mono">Personal</div>
                  <div className="text-6xl font-display font-medium mb-6 tracking-tighter">$0</div>
                  <ul className="space-y-4 mb-10">
                    {["Limited workspace", "Basic search", "Mobile access"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium"><Check size={16} /> {f}</li>
                    ))}
                  </ul>
                </div>
                <button className="w-full py-5 border border-black/10 rounded-2xl font-bold hover:bg-black/5 transition-colors">Start for free</button>
              </motion.div>

              {/* Pro */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-black text-white p-12 rounded-[48px] shadow-2xl text-left transform scale-105 relative overflow-hidden flex flex-col justify-between h-[640px]"
                id="price-pro"
              >
                <div className="relative z-10">
                  <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider mb-8">Professional Choice</div>
                  <div className="text-7xl font-display font-medium mb-4 tracking-tighter">$69</div>
                  <div className="text-xs text-white/40 mb-8">per year, billed annually</div>
                  <ul className="space-y-4 mb-10">
                    {["Unlimited notes", "Advanced organization", "Real-time collaboration", "Visions AI insights"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium text-white/80"><Check size={16} className="text-white" /> {f}</li>
                    ))}
                  </ul>
                </div>
                <button className="w-full py-6 bg-white text-black rounded-2xl font-bold hover:bg-white/90 transition-colors relative z-10 shadow-xl">Upgrade to Premium</button>
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
              </motion.div>

              {/* Enterprise */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-12 rounded-[48px] border border-black/5 text-left flex flex-col justify-between h-[600px]"
                id="price-enterprise"
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-8 font-mono">Enterprise</div>
                  <div className="text-6xl font-display font-medium mb-6 tracking-tighter">$149</div>
                  <ul className="space-y-4 mb-10">
                    {["Everything in Pro", "Shared workspaces", "Admin controls", "Dedicated support"].map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium"><Check size={16} /> {f}</li>
                    ))}
                  </ul>
                </div>
                <button className="w-full py-5 border border-black/10 rounded-2xl font-bold hover:bg-black/5 transition-colors">Contact Sales</button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Split 2 */}
        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
              <div className="md:w-1/2">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 block">earned by users today</span>
                <h2 className="text-4xl md:text-5xl font-display font-medium leading-[0.9]">
                  Smarter Notes. One Simple Space to Capture, Organize & Remember
                </h2>
              </div>
              <div className="md:w-1/2">
                <p className="text-lg text-gray-500">
                  Simplify the way you take notes. Write down your thoughts instantly, organize them into clear 
                  categories, and find anything in seconds. Capture ideas in real time, stay focused with smart 
                  organization, and keep all your notes in one place that moves with you.
                </p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-gray-100 rounded-[40px] p-12 min-h-[500px] flex items-center justify-center overflow-hidden group">
                <motion.div 
                  initial={{ rotate: -5 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-50 relative max-w-sm"
                >
                  <div className="flex gap-2 mb-6">
                    {[1,2,3,4,5].map(i => <div key={i} className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center"><Zap size={14} className="text-gray-200" /></div>)}
                  </div>
                  <div className="h-4 bg-gray-50 w-full mb-4 rounded" />
                  <div className="h-4 bg-gray-50 w-5/6 mb-4 rounded" />
                  <div className="h-4 bg-gray-50 w-4/6 rounded" />
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-black rounded-full flex items-center justify-center text-white font-bold rotate-12 group-hover:rotate-0 transition-transform">
                    Pro
                  </div>
                </motion.div>
              </div>

              <div className="space-y-8 py-8">
                {[
                  { title: "Smart Note Capture", icon: <Zap />, desc: "Quickly jot down ideas, tasks, and reminders without losing flow. Add tags, folders, or checklists to keep everything in order." },
                  { title: "Adaptive Organization", icon: <Layout />, desc: "Your notes grow with you. Use smart search, categories, and links to connect ideas and find what you need instantly." },
                  { title: "Simple & Flexible", icon: <PenTool />, desc: "A tool that fits your style—whether for study, work, or personal journaling. Take notes your way, on the fly, and access them anytime." }
                ].map((item) => (
                  <div key={item.title} className="flex gap-6 group">
                    <div className="w-14 h-14 bg-white border border-gray-200 rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-black group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="bg-black rounded-[64px] p-24 text-center relative overflow-hidden">
              <div className="relative z-10">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="inline-flex px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60 mb-12"
                >
                  Limited Time Access
                </motion.div>
                <h2 className="text-6xl md:text-9xl font-display font-medium text-white mb-16 leading-[0.8] tracking-tighter uppercase">
                  Think Better.<br />Fast.
                </h2>
                <div className="flex flex-wrap justify-center gap-6">
                  <button className="px-12 py-6 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl shadow-white/10">
                    Get Started Free
                  </button>
                  <button className="px-12 py-6 bg-transparent border border-white/20 text-white rounded-full font-bold text-xl hover:bg-white/5 transition-colors">
                    View Pricing
                  </button>
                </div>
              </div>
              
              {/* Abstract decorative elements */}
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-white/10 to-transparent blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-white/5 to-transparent blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>
          </div>
        </section>
      </main>      {/* Footer */}
      <footer className="pt-32 pb-12 border-t border-black/5 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-32">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <ScribblitLogo className="w-8 h-8" />
                <span className="font-display font-bold text-xl tracking-tighter uppercase">Scribblit</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-medium">
                The high-performance workspace for elite thinkers. Capture clarity in chaos.
              </p>
              <div className="flex gap-6">
                <Github size={20} className="hover:text-black cursor-pointer transition-colors text-black/20" />
                <Globe size={20} className="hover:text-black cursor-pointer transition-colors text-black/20" />
              </div>
            </div>

            {[
              { title: "Platform", links: ["Features", "Security", "Desktop", "Mobile"] },
              { title: "Corporate", links: ["About", "Vision", "Careers", "Legal"] },
              { title: "Support", links: ["Documentation", "Terms", "Privacy", "Status"] }
            ].map(col => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-widest text-black mb-8">{col.title}</h3>
                <ul className="space-y-4">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-gray-400 text-sm font-medium hover:text-black transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-black/5 gap-6 text-[10px] font-bold uppercase tracking-widest text-black/20">
            <p>© 2025 Scribblit Intelligence. All rights reserved.</p>
            <div className="flex gap-8">
              <span>Made in San Francisco</span>
              <span>Cloud Status: Optimal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
