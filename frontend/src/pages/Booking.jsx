import { useLocation, useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Loader2, 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  OctagonAlert, 
  ShieldCheck, 
  Wallet,
  MapPin,
  ArrowRight
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

export default function Booking() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const machine = location.state?.machine;

  // --- FORM STATE ---
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Get today's date in YYYY-MM-DD format for date input constraints
  const today = new Date().toISOString().split("T")[0];

  // --- PRE-FLIGHT CHECK ---
  const isAlreadyRented = machine?.status === "rented" || machine?.isRented === true;

  useEffect(() => {
    if (isAlreadyRented) {
      toast.error("Resource Unavailable: This asset is currently in the field.");
    }
  }, [isAlreadyRented]);

  // --- CALCULATION: Price Summary ---
  const bookingSummary = useMemo(() => {
    if (!startDate || !endDate || !machine) return { days: 0, total: 0 };
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    return {
      days: diffDays > 0 ? diffDays : 0,
      total: diffDays > 0 ? diffDays * machine.pricePerDay : 0
    };
  }, [startDate, endDate, machine]);

  // --- HANDLER: Submission ---
  const handleBookNow = async () => {
    if (!user) {
      toast.error("Authentication required to reserve assets.");
      return;
    }

    if (!startDate || !endDate) {
      toast.error("Temporal parameters required. Select your dates.");
      return;
    }

    if (bookingSummary.days <= 0) {
      toast.error("Invalid duration. Return date must follow deployment date.");
      return;
    }

    setLoading(true);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };

      // Payload sent to backend
      const bookingData = {
        machineId: machine._id,
        startDate,
        endDate,
        totalPrice: bookingSummary.total,
        status: "pending" // Explicitly setting pending for the Owner Dashboard
      };

      await axios.post("http://localhost:5000/api/bookings", bookingData, config);
      
      toast.success("Deployment Request Sent to Owner!");
      
      // Redirect to user's booking list after success
      setTimeout(() => navigate("/my-bookings"), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Protocol Error: Booking failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!machine) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <p className="font-black text-slate-400 uppercase tracking-widest mb-4">No Asset Selected</p>
        <button onClick={() => navigate("/marketplace")} className="text-emerald-600 font-bold underline">Return to Fleet</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9F8] text-slate-900 py-12 px-6">
      <Toaster position="top-center" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
      >
        {/* --- LEFT COLUMN: ASSET PREVIEW --- */}
        <div className="space-y-8">
          <button 
            onClick={() => navigate(-1)} 
            className="group flex items-center gap-3 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Marketplace
          </button>

          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
            <img src={machine.image} alt={machine.name} className="w-full h-[500px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={18} className="text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Asset</span>
              </div>
              <h1 className="text-5xl font-[1000] tracking-tighter leading-none">{machine.name}</h1>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Location</p>
                <p className="font-bold text-slate-700">{machine.location}</p>
              </div>
            </div>
            <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Daily Rate</p>
                <p className="text-2xl font-black text-emerald-600">${machine.pricePerDay}</p>
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN: BOOKING FORM --- */}
        <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl border border-slate-100">
          <div className="mb-10 text-center">
            <div className="inline-block p-4 bg-slate-900 text-white rounded-3xl mb-6">
              <CalendarIcon size={32} />
            </div>
            <h3 className="text-3xl font-[1000] tracking-tight mb-2">Reservation</h3>
            <p className="text-slate-400 font-medium">Select deployment timeframe</p>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Start Date</label>
                <input 
                  type="date" 
                  min={today}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full p-5 bg-slate-50 border-2 border-transparent rounded-3xl focus:border-emerald-500 focus:bg-white outline-none font-bold transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">End Date</label>
                <input 
                  type="date" 
                  min={startDate || today}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full p-5 bg-slate-50 border-2 border-transparent rounded-3xl focus:border-emerald-500 focus:bg-white outline-none font-bold transition-all"
                />
              </div>
            </div>

            <AnimatePresence>
              {bookingSummary.total > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="p-8 bg-emerald-50/50 rounded-[2.5rem] border border-emerald-100"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-500 font-bold uppercase text-xs tracking-widest">Duration</span>
                    <span className="font-black text-slate-900">{bookingSummary.days} Days</span>
                  </div>
                  <div className="h-[1px] bg-emerald-200/50 mb-6" />
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-600 text-white rounded-2xl flex items-center justify-center">
                        <Wallet size={20} />
                      </div>
                      <span className="font-black text-emerald-900 uppercase text-lg">Total</span>
                    </div>
                    <span className="text-4xl font-[1000] text-emerald-600">${bookingSummary.total}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleBookNow}
              disabled={loading || isAlreadyRented}
              className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 hover:bg-emerald-600 transition-all shadow-xl disabled:opacity-50 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" /> : <>Request Booking <ArrowRight /></>}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}