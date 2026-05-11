import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, Tag, Trash2, Box, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { getMyBookings, updateBookingStatus } from "../api/bookings.api";

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // This matches your backend server URL
  const API_BASE_URL = "http://localhost:5000"; 

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const data = await getMyBookings();
        // Filters only bookings where the machine object was successfully populated
        const validBookings = data.filter(b => b.machine && typeof b.machine === 'object');
        setBookings(validBookings);
      } catch (error) {
        console.error("Sync Error:", error);
        toast.error("Could not sync with the fleet database.");
      } finally {
        setLoading(false);
      }
    };
    fetchRentals();
  }, [user]);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this rental?")) return;
    try {
      // The backend route must NOT have authorizeRoles('owner') for this to work
      await updateBookingStatus(id, "cancelled");
      
      // Update UI: remove the cancelled item
      setBookings(prev => prev.filter(b => b._id !== id));
      toast.success("Deployment cancelled.");
    } catch (error) {
      console.error(error);
      toast.error("Cancellation protocol failed (Check Permissions).");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
      <Loader2 className="animate-spin text-emerald-600" size={40} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] pb-20 selection:bg-emerald-100">
      <Toaster position="bottom-right" />
      
      {/* Header */}
      <div className="bg-white border-b border-gray-100 pt-12 pb-8 px-6 mb-12 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <button 
              onClick={() => navigate("/marketplace")} 
              className="flex items-center gap-2 text-gray-400 font-bold text-sm mb-4 hover:text-emerald-600 transition"
            >
              <ArrowLeft size={16} /> Back to Marketplace
            </button>
            <h1 className="text-5xl font-[900] tracking-tighter text-[#1A1A1A]">
              My <span className="text-emerald-600">Rentals</span>
            </h1>
          </div>
          <div className="bg-emerald-50 text-emerald-700 px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest border border-emerald-100">
            {bookings.length} Active Nodes
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {bookings.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[4rem] border-2 border-dashed border-gray-200">
            <Box size={40} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 text-xl font-bold">No active field deployments.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence>
              {bookings.map((b) => {
                const machine = b.machine;
                
                // 1. Clean up the image URL to handle local uploads vs external links
                const imageSrc = machine?.image?.startsWith('http') 
                  ? machine.image 
                  : `${API_BASE_URL}/${machine?.image}`.replace(/([^:]\/)\/+/g, "$1");

                // 2. Calculate days if not provided by backend
                const start = new Date(b.startDate);
                const end = new Date(b.endDate);
                const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

                return (
                  <motion.div
                    key={b._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group bg-white rounded-[3rem] p-6 flex flex-col md:flex-row gap-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-700"
                  >
                    {/* Image Section */}
                    <div className="relative w-full md:w-48 h-48 shrink-0 overflow-hidden rounded-[2.5rem] bg-gray-100 flex items-center justify-center">
                      {machine?.image ? (
                        <img 
                          src={imageSrc} 
                          alt={machine?.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                          onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = "https://placehold.co/400x400/emerald/white?text=Asset";
                          }}
                        />
                      ) : (
                        <Box size={40} className="text-gray-300" />
                      )}
                      <div className="absolute top-4 left-4 bg-emerald-500 text-white p-2 rounded-2xl shadow-lg">
                        <CheckCircle size={16} />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-grow flex flex-col justify-between py-2">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h2 className="text-3xl font-black text-[#1A1A1A] tracking-tighter">
                            {machine?.name || "Unknown Asset"}
                          </h2>
                          <span className="text-2xl font-[1000] text-emerald-600 tracking-tighter">
                            ${b.totalPrice}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-6 mt-6">
                          <div className="flex items-center gap-2 text-gray-500 text-xs font-black uppercase tracking-widest">
                            <Calendar size={14} className="text-emerald-500" />
                            {diffDays} Days
                          </div>
                          <div className="flex items-center gap-2 text-gray-500 text-xs font-black uppercase tracking-widest">
                            <Tag size={14} className="text-emerald-500" />
                            ${machine?.pricePerDay || 0}/day
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-8">
                        <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl">
                          <div className={`w-2 h-2 rounded-full ${b.status === 'confirmed' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                            {b.status}
                          </span>
                        </div>
                        
                        <button
                          onClick={() => handleCancel(b._id)}
                          className="flex items-center gap-2 text-gray-300 hover:text-red-500 font-black text-[10px] uppercase tracking-widest transition-colors p-2"
                        >
                          <Trash2 size={16} /> Terminate
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}