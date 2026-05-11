import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/auth.api.js";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from 'react-toastify';
import { User, Tractor, Mail, Lock, ChevronRight, Sprout, ShieldCheck } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "renter" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) return toast.error("Please fill all fields");
    setLoading(true);
    try {
      await registerUser(form);
      toast.success("Welcome to the network!");
      navigate("/auth");
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05080a] flex items-center justify-center p-4 font-sans selection:bg-lime-400 selection:text-black">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-full h-full bg-emerald-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-lime-900/5 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row bg-[#0c1113]/80 backdrop-blur-2xl border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl"
      >
        {/* Visual Brand Side */}
        <div className="hidden lg:flex w-5/12 bg-gradient-to-br from-emerald-900 to-black p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12">
              <div className="p-2 bg-lime-400 rounded-xl shadow-[0_0_20px_rgba(163,230,53,0.4)]">
                <Sprout className="text-black" size={24} />
              </div>
              <span className="text-white font-black tracking-tighter text-xl italic">TITAN AGRI</span>
            </div>
            <h2 className="text-5xl font-black text-white leading-[1.1] mb-6">
              Join the <span className="text-lime-400 italic">Elite</span> Machinery Network.
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Scale your farming operations with military-grade efficiency and premium equipment access.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
            <ShieldCheck className="text-lime-400" />
            <span className="text-xs text-slate-300 font-bold tracking-widest uppercase">Verified Secure Protocol</span>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex-1 p-8 md:p-16 lg:p-20">
          <header className="mb-10">
            <h1 className="text-4xl font-black text-white tracking-tighter">Create Identity</h1>
            <p className="text-slate-500 font-medium mt-2">Initialize your agricultural profile.</p>
          </header>

          <div className="space-y-8">
            {/* Role Selection */}
            <div className="grid grid-cols-2 gap-4">
              {["renter", "owner"].map((role) => (
                <button
                  key={role}
                  onClick={() => setForm({ ...form, role })}
                  className={`relative group p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 ${
                    form.role === role 
                    ? "border-lime-400 bg-lime-400/5 text-white" 
                    : "border-white/5 bg-white/5 text-slate-500 hover:border-white/20"
                  }`}
                >
                  {role === "renter" ? <User size={28} /> : <Tractor size={28} />}
                  <span className="uppercase tracking-[0.2em] text-[10px] font-black">{role}</span>
                  {form.role === role && (
                    <motion.div layoutId="active" className="absolute inset-0 border-2 border-lime-400 rounded-3xl shadow-[0_0_30px_rgba(163,230,53,0.1)]" />
                  )}
                </button>
              ))}
            </div>

            {/* Inputs */}
            <div className="space-y-5">
              {[
                { name: "name", type: "text", placeholder: "Full Legal Name", icon: User },
                { name: "email", type: "email", placeholder: "Primary Email", icon: Mail },
                { name: "password", type: "password", placeholder: "Secure Cipher", icon: Lock },
              ].map((field) => (
                <div key={field.name} className="group relative">
                  <field.icon className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-lime-400 transition-colors" size={18} />
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/5 rounded-2xl outline-none focus:border-lime-400/50 focus:bg-white/10 transition-all text-white font-medium placeholder:text-slate-600"
                  />
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#bef264" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-lime-400 text-black py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(163,230,53,0.2)] disabled:opacity-50"
            >
              {loading ? "INITIALIZING..." : "COMMENCE STARTUP"} <ChevronRight />
            </motion.button>
          </div>

          <p className="text-center mt-10 text-slate-500 text-sm font-medium">
            Already registered?{" "}
            <Link to="/auth" className="text-white font-bold hover:text-lime-400 transition-all underline underline-offset-8 decoration-lime-400/20">
              Access Vault
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}