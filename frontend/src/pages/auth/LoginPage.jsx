import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, HeartPulse, ArrowRight, Eye, EyeOff } from 'lucide-react';
import useAuthStore from '../../store/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      {/* Brand Side Panel */}
      <div className="hidden lg:flex w-[40%] bg-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 0 L100 100 M100 0 L0 100" stroke="white" strokeWidth="0.1" fill="none" />
          </svg>
        </div>
        
        <div className="relative z-10 text-white">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl shadow-xl">
              <HeartPulse className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter">MedCore</h1>
          </div>
          
          <h2 className="text-4xl font-bold mb-8 leading-tight">The Future of <br/>Hospital Management.</h2>
          
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">Secure & Compliant</p>
                <p className="text-white/60 text-sm">Enterprise-grade medical security</p>
              </div>
            </div>
          </div>

          <div className="mt-24 p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
            <p className="text-white/80 italic text-lg font-medium">
              "Efficiency is the key to better patient care. MedCore provides the tools we need."
            </p>
            <p className="mt-4 font-bold text-primary-light">— Hospital Administration</p>
          </div>
        </div>
      </div>

      {/* Login Form Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-24 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Welcome Back</h2>
            <p className="text-slate-500 font-medium">Please enter your credentials to access the portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-widest">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input
                    type="email"
                    required
                    className="w-full bg-white border-2 border-slate-100 rounded-2xl py-5 pl-14 pr-6 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-slate-800 font-medium shadow-sm"
                    placeholder="admin@medcore.health"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 mb-3 uppercase tracking-widest">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full bg-white border-2 border-slate-100 rounded-2xl py-5 pl-14 pr-14 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-slate-800 font-medium shadow-sm"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 animate-in slide-in-from-top-2">
                <span className="text-sm font-bold">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black py-5 rounded-2xl shadow-2xl shadow-primary/30 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  SIGN IN TO PORTAL
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-slate-400 text-sm font-medium">
              Forgot password? <a href="#" className="text-primary font-black hover:underline">Contact System Admin</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
