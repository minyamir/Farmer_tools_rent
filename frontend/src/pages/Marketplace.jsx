import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  MapPin, 
  Star, 
  ArrowRight, 
  SlidersHorizontal, 
  Lock, 
  LayoutDashboard,
  CheckCircle2
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function Marketplace() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "All", icon: "🚜" },
    { name: "Ploughing", icon: "🌱" },
    { name: "Digging", icon: "⚒️" },
    { name: "Watering Plants", icon: "💧" },
    { name: "Other", icon: "📦" }
  ];

  useEffect(() => {
    const fetchMachines = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/machines");
        setMachines(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        toast.error("Failed to sync with central fleet.");
        setLoading(false);
      }
    };
    fetchMachines();
  }, []);

  const handleAction = (machine) => {
    if (machine.status === "rented" || machine.isRented) {
      toast.error("Unit Occupied: This asset is currently deployed.", {
        style: {
          borderRadius: '20px',
          background: '#0f172a',
          color: '#fff',
          fontFamily: 'sans-serif',
          fontWeight: 'bold'
        },
        icon: '🚫'
      });
      return;
    }
    navigate(`/booking/${machine._id}`, { state: { machine } });
  };

  const filteredMachines = machines.filter((m) => {
    const matchesCategory = selectedCategory === "All" || 
                           m.category?.name === selectedCategory || 
                           m.category === selectedCategory;
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.location?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-emerald-100">
      <Toaster position="bottom-center" />
      
      {/* --- PREMIUM HERO SECTION --- */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-900 via-slate-900 to-slate-900" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-4 mb-8"
          >
            <span className="px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full backdrop-blur-md">
              Burie Agri-Tech
            </span>
            <button 
              onClick={() => navigate("/my-bookings")}
              className="px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] bg-white/10 text-white border border-white/20 rounded-full backdrop-blur-md hover:bg-white hover:text-slate-900 transition-all flex items-center gap-2"
            >
              <LayoutDashboard size={12} /> My Deployments
            </button>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-[1000] text-white tracking-tight mb-8"
          >
            Premium <span className="text-emerald-500 italic">Fleet.</span>
          </motion.h1>
          
          {/* SEARCH & FILTER BAR */}
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl group-hover:bg-emerald-500/30 transition-all duration-500" />
            <div className="relative flex flex-col md:flex-row items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-2xl rounded-[2.5rem] p-3 shadow-2xl">
              <div className="flex-1 flex items-center w-full px-4">
                <Search className="text-emerald-400" size={24} />
                <input 
                  type="text" 
                  placeholder="Search equipment or location..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent p-4 outline-none text-white placeholder:text-white/40 font-bold"
                />
              </div>
              <button className="w-full md:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-10 py-5 rounded-[1.8rem] font-black transition-all active:scale-95 shadow-xl">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-20 pb-24">
        
        {/* --- CATEGORY PILLS --- */}
        <div className="flex justify-start md:justify-center gap-4 mb-20 overflow-x-auto pb-6 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-3 px-8 py-5 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all duration-500 border whitespace-nowrap
                ${selectedCategory === cat.name 
                  ? "bg-white border-white shadow-2xl text-emerald-600 scale-110" 
                  : "bg-white/80 border-slate-100 text-slate-400 hover:bg-white hover:text-slate-600 backdrop-blur-md"}`}
            >
              <span className="text-xl">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* --- DYNAMIC GRID --- */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1,2,3].map(i => <div key={i} className="h-[500px] bg-slate-100 animate-pulse rounded-[4rem]" />)}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredMachines.map((machine) => {
                const isRented = machine.status === "rented" || machine.isRented;
                
                return (
                  <motion.div
                    key={machine._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={!isRented ? { y: -20 } : {}}
                    className={`group relative bg-white rounded-[4rem] overflow-hidden border border-slate-50 shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-700
                      ${isRented ? "opacity-80 grayscale-[0.3]" : "hover:shadow-[0_50px_100px_rgba(16,185,129,0.15)]"}`}
                  >
                    {/* Image Area */}
                    <div className="relative h-80 overflow-hidden">
                      <img
                        src={machine.image}
                        alt={machine.name}
                        className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      {/* Floating Info Labels */}
                      <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-6 py-3 rounded-2xl shadow-2xl">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Daily Utility</p>
                        <p className="text-2xl font-[1000] text-emerald-600 leading-none">${machine.pricePerDay}</p>
                      </div>

                      {isRented ? (
                        <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2 font-black text-[10px] uppercase tracking-widest shadow-xl">
                          <Lock size={12} /> Unit Rented
                        </div>
                      ) : (
                        <div className="absolute top-6 right-6 flex items-center gap-1.5 bg-slate-900/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                          <CheckCircle2 size={14} className="text-emerald-400" />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Active Fleet</span>
                        </div>
                      )}
                    </div>

                    {/* Content Section */}
                    <div className="p-12">
                      <div className="flex items-center gap-2 mb-4">
                        <div className={`w-2.5 h-2.5 rounded-full ${isRented ? 'bg-slate-300' : 'bg-emerald-500 animate-pulse'}`} />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                          {machine.category?.name || "Machinery"}
                        </span>
                      </div>
                      
                      <h2 className="text-4xl font-[1000] mb-6 text-slate-900 group-hover:text-emerald-600 transition-colors tracking-tighter">
                        {machine.name}
                      </h2>

                      <div className="flex items-center gap-2 text-slate-400 font-bold text-sm mb-10">
                        <MapPin size={18} className="text-emerald-500" />
                        {machine.location || "Burie Hub"}
                      </div>

                      <button
                        onClick={() => handleAction(machine)}
                        className={`group/btn w-full py-6 rounded-[2.5rem] font-black text-lg flex items-center justify-center gap-4 transition-all duration-500 shadow-xl 
                          ${isRented 
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none" 
                            : "bg-slate-900 text-white hover:bg-emerald-600 hover:shadow-emerald-500/30 active:scale-95"}`}
                      >
                        {isRented ? "Asset Occupied" : "Reserve Deployment"}
                        {!isRented && <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* --- FLOATING STATUS BAR (Optional but looks cool) --- */}
      <motion.div 
        initial={{ y: 100 }} animate={{ y: 0 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-slate-900/90 backdrop-blur-xl border border-white/10 px-8 py-4 rounded-full shadow-2xl flex items-center gap-8 md:flex hidden"
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
          <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">System Live</span>
        </div>
        <div className="h-4 w-[1px] bg-white/10" />
        <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">Total Fleet: {machines.length} Units</span>
        <button 
          onClick={() => navigate("/my-bookings")}
          className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] hover:text-white transition-colors"
        >
          Manage Bookings
        </button>
      </motion.div>
    </div>
  );
}