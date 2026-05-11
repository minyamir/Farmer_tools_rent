import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Hero from "../assets/images/image.png"; // Ensure this is a high-res agricultural asset
import { motion, useScroll, useTransform } from "framer-motion";
import About from "../components/common/About";
import Contact from "../components/common/Contact";
import { 
  Zap, ArrowRight, ShieldCheck, Globe, Cpu, ChevronDown, Leaf, Sprout
} from "lucide-react";

export default function Landing() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  
  const yHero = useTransform(scrollY, [0, 500], [0, -120]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <div className="min-h-screen bg-[#0E110E] text-[#E0E7E0] selection:bg-[#4ade80] selection:text-black font-sans overflow-x-hidden">
      
      {/* --- ORGANIC BACKGROUND LAYERS --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Deep Forest Glow */}
        <div className="absolute top-[-10%] left-[-5%] w-[700px] h-[700px] bg-[#1a3a1a]/30 blur-[180px] rounded-full" />
        {/* Earthy Clay Glow */}
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#3a2a1a]/10 blur-[150px] rounded-full" />
        {/* Grain Texture to simulate soil/natural feel */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-[0.05] mix-blend-overlay" />
      </div>

      {/* --- REFINED EARTH-NAV --- */}
      <nav className="fixed top-8 w-full z-[100] px-6">
        <motion.div 
          initial={{ y: -20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          className="max-w-5xl mx-auto bg-[#161a16]/60 backdrop-blur-2xl border border-white/5 py-4 px-10 rounded-full flex justify-between items-center shadow-[0_30px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="text-xl font-bold tracking-tight flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-[#2D5A27] rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-all duration-500 shadow-lg shadow-[#2D5A27]/20">
              <Leaf size={20} className="text-[#A7C0A7]" />
            </div>
            <span className="font-serif italic text-2xl tracking-tighter text-white">Burie<span className="text-[#4ade80] font-sans not-italic font-black ml-1 text-sm uppercase tracking-widest">Agri</span></span>
          </div>

          <div className="hidden md:flex gap-12 text-[11px] font-bold uppercase tracking-[0.3em] text-[#7A8A7A]">
            <a href="#fleet" className="hover:text-white transition-colors">The Fleet</a>
            <a href="#intel" className="hover:text-white transition-colors">Yield Intel</a>
            <a href="#about" className="hover:text-white transition-colors">Heritage</a>
          </div>

          <button 
            onClick={() => navigate(user ? "/dashboard" : "/auth")}
            className="bg-[#E0E7E0] text-black px-7 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#4ade80] transition-all active:scale-95 shadow-lg"
          >
            {user ? "Dashboard" : "Begin Harvest"}
          </button>
        </motion.div>
      </nav>

      {/* --- THE HERITAGE HERO --- */}
      <section className="relative pt-80 pb-32 px-6">
        <motion.div style={{ opacity: opacityHero, y: yHero }} className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-10"
          >
            <Sprout size={16} className="text-[#4ade80]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-[#A7C0A7]">Cultivating the Future of Ethiopia</span>
          </motion.div>
          
          <h1 className="text-[10vw] md:text-[8.5rem] font-serif italic leading-[0.85] text-white mb-16 tracking-tighter">
            Legacy <br /> 
            <span className="font-sans not-italic font-black text-transparent bg-clip-text bg-gradient-to-b from-[#E0E7E0] to-[#4ade80]">Refined.</span>
          </h1>

          <div className="flex flex-col md:flex-row gap-16 justify-center items-center max-w-5xl mx-auto">
            <p className="text-xl md:text-2xl text-[#7A8A7A] font-medium leading-snug text-center md:text-left md:w-1/2">
              Burie's most powerful agricultural network. Rent world-class machinery or deploy your fleet with <span className="text-white underline decoration-[#4ade80] decoration-2 underline-offset-8">total precision.</span>
            </p>
            
            <motion.div 
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/marketplace")}
              className="cursor-pointer group flex items-center gap-6 bg-white/5 p-4 rounded-full border border-white/10 pr-10 hover:bg-white/10 transition-all"
            >
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-black shadow-2xl group-hover:bg-[#4ade80] transition-colors">
                <ArrowRight size={32} />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase font-black tracking-widest text-[#4ade80]">Explore Assets</span>
                <span className="text-xl font-bold text-white">Marketplace</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- THE TERRA BENTO --- */}
      <section className="max-w-7xl mx-auto px-6 py-40 grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
          
          {/* Main Visual Card */}
          <div className="md:col-span-2 md:row-span-2 bg-[#161a16] border border-white/5 rounded-[3.5rem] p-16 relative overflow-hidden group shadow-2xl">
            <div className="relative z-10">
              <span className="text-[#4ade80] font-black tracking-[0.3em] uppercase text-[10px] mb-4 block">Precision Logistics</span>
              <h3 className="text-6xl font-serif italic text-white mb-6 leading-none">The Burie <br/> Standard.</h3>
              <p className="text-[#7A8A7A] font-bold max-w-xs text-lg">Verified machinery, Tier-1 insurance, and local expertise for every hectare.</p>
            </div>
            <motion.img 
              style={{ y: useTransform(scrollY, [200, 1200], [50, -50]) }}
              src={Hero} alt="Agriculture" 
              className="absolute -right-20 -bottom-10 w-[600px] object-cover mix-blend-lighten opacity-40 group-hover:opacity-80 transition-opacity duration-700"
            />
          </div>

          {/* Secure Card */}
          <div className="bg-[#2D5A27] rounded-[3.5rem] p-12 text-[#E0E7E0] flex flex-col justify-between group hover:bg-[#3d7a35] transition-all shadow-xl">
            <ShieldCheck size={50} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="text-4xl font-bold leading-tight mb-2 uppercase tracking-tighter">Harvest <br/> Protection.</h3>
              <p className="font-bold text-[10px] tracking-widest uppercase text-white/50">Secure Transactions</p>
            </div>
          </div>

          {/* Network Card */}
          <div className="bg-white rounded-[3.5rem] p-12 text-black flex flex-col justify-between shadow-2xl transform hover:-translate-y-2 transition-all">
            <Globe size={40} className="text-[#2D5A27]" />
            <div>
               <h3 className="text-5xl font-black tracking-tighter leading-none mb-1 uppercase">200+</h3>
               <p className="font-bold text-black/40 text-sm uppercase">Active Burie Farmers</p>
            </div>
          </div>

          {/* Feature Card */}
          <div className="md:col-span-2 bg-[#1a1f1a] border border-white/5 rounded-[3.5rem] p-12 flex items-center justify-between group overflow-hidden">
            <div className="flex gap-8 items-center">
              <div className="w-20 h-20 bg-[#2D5A27]/20 rounded-3xl flex items-center justify-center text-[#4ade80] group-hover:bg-[#2D5A27] group-hover:text-white transition-all">
                <Cpu size={32} />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white tracking-tight">Smart Yield Tracking</h3>
                <p className="text-[#7A8A7A] font-medium">Real-time GPS fleet monitoring.</p>
              </div>
            </div>
          </div>
      </section>

      <About />
      <Contact />

      <footer className="py-24 border-t border-white/5 text-center bg-black/20 backdrop-blur-md">
        <p className="text-[11px] font-bold tracking-[0.8em] uppercase text-[#3A4A3A]">© 2026 BURIE AGRI SYSTEMS — HERITAGE PROTOCOL</p>
      </footer>
    </div>
  );
}