import { motion } from "framer-motion";
import AboutImage from "../../assets/images/f.png";
import { Target, Users, Sprout } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative bg-white py-32 px-6 overflow-hidden">
      {/* Subtle Background Text */}
      <div className="absolute top-10 left-10 text-[15rem] font-black text-slate-50 opacity-[0.02] select-none pointer-events-none">
        EST. 2026
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          {/* Image Side with Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            {/* The "Experience" Badge */}
            <div className="absolute -top-6 -right-6 z-20 bg-emerald-600 text-white p-8 rounded-full shadow-2xl flex flex-col items-center justify-center rotate-12">
              <span className="text-3xl font-black italic font-serif leading-none">10k+</span>
              <span className="text-[10px] uppercase font-bold tracking-widest mt-1">Users</span>
            </div>

            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] border-8 border-white">
              <img
                src={AboutImage}
                alt="Modern Farm Management"
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
              />
            </div>
            
            {/* Geometric Accent */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-50 rounded-[2rem] -z-10 rotate-45"></div>
          </motion.div>

          {/* Text Side */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs mb-4 block">
                Our Heritage
              </span>
              <h2 className="text-5xl md:text-7xl font-[900] text-slate-900 tracking-tighter leading-none mb-8">
                Cultivating the <br /> 
                <span className="text-emerald-600 italic font-serif">Future of Ag-Tech.</span>
              </h2>
              
              <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10 max-w-xl">
                FarmRent isn't just a marketplace; it's a specialized ecosystem. We bridge the gap between heavy machinery ownership and on-the-ground farming efficiency.
              </p>

              {/* Bento-style Feature List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-3xl group hover:bg-emerald-600 transition-colors duration-500">
                  <Target className="text-emerald-600 mb-4 group-hover:text-white transition-colors" size={28} />
                  <h4 className="text-lg font-black mb-2 group-hover:text-white transition-colors">Precision Booking</h4>
                  <p className="text-sm text-slate-500 group-hover:text-emerald-50 transition-colors font-medium">Streamlined logistics for every acre.</p>
                </div>
                
                <div className="p-6 bg-slate-50 rounded-3xl group hover:bg-emerald-600 transition-colors duration-500">
                  <Users className="text-emerald-600 mb-4 group-hover:text-white transition-colors" size={28} />
                  <h4 className="text-lg font-black mb-2 group-hover:text-white transition-colors">Verified Network</h4>
                  <p className="text-sm text-slate-500 group-hover:text-emerald-50 transition-colors font-medium">Every machine and owner is vetted.</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 text-slate-900 font-black flex items-center gap-3 border-b-2 border-emerald-500 pb-2 hover:text-emerald-600 transition-all"
              >
                Discover our full mission <Sprout size={20} />
              </motion.button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}