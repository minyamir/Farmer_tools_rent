import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/auth.api";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, ArrowRight, Loader2, Sprout } from "lucide-react";

export default function Auth() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await loginUser(form);
      const userData = { ...data }; // Assuming your API returns correct fields
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      navigate(data.role === "owner" ? "/dashboard" : "/marketplace");
    } catch (err) {
      setError(err.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0f0d] relative overflow-hidden font-sans">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-emerald-900/20 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-lime-900/10 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl z-10 px-4"
      >
        <div className="bg-[#111814]/80 backdrop-blur-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-[3rem] overflow-hidden flex flex-col md:flex-row">
          
          {/* Form Side */}
          <div className="w-full p-8 md:p-14">
            <div className="flex items-center gap-2 mb-8 justify-center md:justify-start">
               <div className="p-2 bg-lime-400 rounded-lg">
                  <Sprout className="text-black" size={24} />
               </div>
               <span className="text-white font-bold tracking-widest text-sm uppercase">AgriTech Premium</span>
            </div>

            <div className="mb-10 text-center md:text-left">
              <h1 className="text-5xl font-extrabold text-white tracking-tighter mb-3">
                Sign <span className="text-lime-400">In.</span>
              </h1>
              <p className="text-slate-400 font-medium">Manage your harvest and machinery.</p>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl mb-6 text-sm flex items-center gap-3"
                >
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              <div className="group">
                <label className="text-xs uppercase tracking-widest text-slate-500 ml-4 mb-2 block font-bold">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-lime-400 transition-colors" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/5 rounded-2xl outline-none focus:border-lime-400/50 focus:bg-white/10 transition-all text-white placeholder:text-slate-600"
                    placeholder="name@harvest.com"
                  />
                </div>
              </div>

              <div className="group">
                <label className="text-xs uppercase tracking-widest text-slate-500 ml-4 mb-2 block font-bold">Secure Password</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-lime-400 transition-colors" size={18} />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-5 bg-white/5 border border-white/5 rounded-2xl outline-none focus:border-lime-400/50 focus:bg-white/10 transition-all text-white placeholder:text-slate-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button className="text-xs font-bold text-slate-400 hover:text-lime-400 transition-colors tracking-widest uppercase">
                  Forgot Password?
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#bef264" }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogin}
                disabled={loading}
                className="w-full bg-lime-400 text-black py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(190,242,100,0.2)] disabled:opacity-50 mt-6"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>ACCESS DASHBOARD <ArrowRight size={20} /></>}
              </motion.button>
            </div>

            <p className="text-center mt-10 text-slate-500 text-sm font-medium">
              Don't have an account?{" "}
              <Link to="/register" className="text-white font-bold hover:text-lime-400 transition-all underline underline-offset-8 decoration-lime-400/30">
                Join the Network
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}