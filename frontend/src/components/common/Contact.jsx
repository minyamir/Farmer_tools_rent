import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 bg-[#FAFAFA] overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-50 rounded-full blur-[120px] -z-10 opacity-60" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Connectivity
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-[900] text-slate-900 tracking-tighter">
            Let’s start a <br />
            <span className="text-emerald-600 italic font-serif">conversation.</span>
          </h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row bg-white rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] overflow-hidden border border-white"
        >
          {/* Info Side (Dark) */}
          <div className="lg:w-2/5 bg-[#1A1A1A] p-12 text-white flex flex-col justify-between relative">
            {/* Decorative pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full" />
            
            <div>
              <h3 className="text-3xl font-black mb-8 leading-tight">Contact <br/>Information</h3>
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-500">
                    <Mail size={20} className="text-emerald-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</p>
                    <p className="font-bold">support@farmrent.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-500">
                    <Phone size={20} className="text-emerald-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone</p>
                    <p className="font-bold">+251 912 345 678</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-500">
                    <MapPin size={20} className="text-emerald-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Office</p>
                    <p className="font-bold">Addis Ababa, Ethiopia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
              <p className="text-sm font-medium text-emerald-100 italic">
                "Our team typically responds within 2 business hours."
              </p>
            </div>
          </div>

          {/* Form Side (Light) */}
          <div className="lg:w-3/5 p-12">
            <div className="flex items-center gap-3 mb-10">
              <MessageSquare className="text-emerald-600" size={24} />
              <h3 className="text-2xl font-black text-slate-900">Send a Message</h3>
            </div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Message</label>
                <textarea
                  placeholder="How can we help your farm grow?"
                  rows={4}
                  className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-medium resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#1A1A1A] text-white font-black py-5 rounded-2xl hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3 group"
              >
                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}