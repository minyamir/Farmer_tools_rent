import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, Tractor, Users, Activity, Trash2, 
  Check, X, Upload, DollarSign, Loader2 
} from "lucide-react";

export default function OwnerDashboard() {
  const { user } = useAuth();
  
  // --- STATE MANAGEMENT ---
  const [machines, setMachines] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMachine, setNewMachine] = useState({ 
    name: "", 
    pricePerDay: "", 
    image: "", 
    description: "", 
    location: "", 
    category: "65c8f1a2b3c4d5e6f7a8b9c0" 
  });

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` },
        };

        const [bookingRes, machineRes] = await Promise.all([
          axios.get("http://localhost:5000/api/bookings/owner", config),
          axios.get("http://localhost:5000/api/machines")
        ]);

        setBookings(bookingRes.data);
        const myMachines = machineRes.data.filter(m => m.owner?._id === user._id);
        setMachines(myMachines);
      } catch (error) {
        console.error("Dashboard Sync Error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchDashboardData();
  }, [user]);

  // --- ACTIONS ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setNewMachine((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleAddMachine = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.post("http://localhost:5000/api/machines", newMachine, config);
      setMachines([...machines, data]);
      setNewMachine({ name: "", pricePerDay: "", image: "", description: "", location: "", category: "65c8f1a2b3c4d5e6f7a8b9c0" });
      alert("Asset listed in the marketplace.");
    } catch (error) {
      alert(error.response?.data?.message || "Listing failed");
    }
  };

  const handleBookingAction = async (id, action) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const status = action === "approve" ? "confirmed" : "cancelled";
      
      const { data } = await axios.patch(
        `http://localhost:5000/api/bookings/${id}/status`, 
        { status }, 
        config
      );

      // Update UI state locally for instant feedback
      setBookings(prev => prev.map((b) => (b._id === id ? { ...b, status: data.status } : b)));
    } catch (error) {
      alert("Status update failed.");
    }
  };

  const handleDeleteMachine = async (id) => {
    if (!window.confirm("Decommission this asset?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.delete(`http://localhost:5000/api/machines/${id}`, config);
      setMachines(machines.filter(m => m._id !== id));
    } catch (error) {
      alert("Deletion failed");
    }
  };

  // --- CALCULATIONS ---
  const totalEarnings = bookings
    .filter(b => b.status === "confirmed")
    .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
      <p className="font-black text-slate-400 uppercase tracking-widest">Syncing Fleet Data...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* --- HEADER & STATS --- */}
        <header className="mb-12">
          <h1 className="text-4xl font-[900] tracking-tighter text-slate-900 mb-8 uppercase">
            Management <span className="text-emerald-600">Console</span>
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Active Fleet", value: machines.length, icon: Tractor, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Open Requests", value: bookings.filter(b => b.status === "pending").length, icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
              { label: "Net Revenue", value: `$${totalEarnings.toLocaleString()}`, icon: DollarSign, color: "text-emerald-600", bg: "bg-emerald-50" },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
                <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                  <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* --- FORM SECTION --- */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 sticky top-10">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
                <Plus className="text-emerald-600" /> New Listing
              </h2>
              <form onSubmit={handleAddMachine} className="space-y-4">
                <input
                  type="text" placeholder="Machine Model"
                  value={newMachine.name}
                  onChange={(e) => setNewMachine({ ...newMachine, name: e.target.value })}
                  className="w-full p-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 transition-all outline-none font-bold"
                  required
                />
                <input
                  type="number" placeholder="Daily Price ($)"
                  value={newMachine.pricePerDay}
                  onChange={(e) => setNewMachine({ ...newMachine, pricePerDay: e.target.value })}
                  className="w-full p-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 transition-all outline-none font-bold"
                  required
                />
                <input
                  type="text" placeholder="Base Location"
                  value={newMachine.location}
                  onChange={(e) => setNewMachine({ ...newMachine, location: e.target.value })}
                  className="w-full p-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 transition-all outline-none font-bold"
                  required
                />
                <textarea
                  placeholder="Technical Specs & Description"
                  value={newMachine.description}
                  onChange={(e) => setNewMachine({ ...newMachine, description: e.target.value })}
                  className="w-full p-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 transition-all outline-none font-bold h-24"
                  required
                />
                
                <div className="relative group cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  <div className="p-6 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center group-hover:border-emerald-500 transition-colors">
                    {newMachine.image ? (
                      <img src={newMachine.image} className="w-full h-32 object-cover rounded-xl" alt="Preview" />
                    ) : (
                      <>
                        <Upload className="text-slate-300 mb-2" size={32} />
                        <span className="text-xs font-bold text-slate-400">Select Media</span>
                      </>
                    )}
                  </div>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-emerald-600 transition shadow-xl active:scale-95">
                  Publish Asset
                </button>
              </form>
            </div>
          </div>

          {/* --- LISTS SECTION --- */}
          <div className="lg:col-span-2 space-y-10">
            
            <section>
              <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-slate-800 uppercase tracking-tighter">
                <Users size={20} className="text-emerald-600" /> Incoming Requests
              </h3>
              <div className="space-y-4">
                {bookings.length === 0 && <p className="text-slate-400 font-bold ml-2">Queue empty.</p>}
                {bookings.map((b) => (
                  <motion.div key={b._id} layout className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-black">
                        {b.user?.name?.charAt(0) || "U"}
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{b.user?.name || "Renter"}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          {b.machineId?.name || "Machine"} • {new Date(b.startDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {b.status === "pending" ? (
                        <>
                          <button onClick={() => handleBookingAction(b._id, "approve")} className="p-2 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all"><Check size={20} /></button>
                          <button onClick={() => handleBookingAction(b._id, "reject")} className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><X size={20} /></button>
                        </>
                      ) : (
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${b.status === "confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                          {b.status}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-slate-800 uppercase tracking-tighter">
                <Tractor size={20} className="text-emerald-600" /> Active Fleet
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {machines.map((m) => (
                  <motion.div key={m._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-4 rounded-[2rem] border border-slate-100 flex items-center gap-4 group">
                    <img src={m.image} className="w-20 h-20 rounded-2xl object-cover" alt={m.name} />
                    <div className="flex-grow">
                      <p className="font-black text-slate-900 leading-none mb-1">{m.name}</p>
                      <p className="text-sm font-bold text-emerald-600">${m.pricePerDay}/day</p>
                    </div>
                    <button onClick={() => handleDeleteMachine(m._id)} className="p-3 text-slate-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}