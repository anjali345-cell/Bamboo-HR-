
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('admin@hr.com');
  const [password, setPassword] = useState('pass123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await login(email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Invalid email or password. Use admin@hr.com / pass123');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
       <div className="w-full max-w-[1000px] grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 animate-in zoom-in duration-500">
          <div className="p-10 md:p-16 flex flex-col justify-center">
             <div className="flex items-center gap-2 mb-10">
                <div className="bg-emerald-600 text-white p-2 rounded-xl">
                   <Building2 size={24} />
                </div>
                <span className="text-2xl font-black text-emerald-800 tracking-tight">HRMS PRO</span>
             </div>

             <h2 className="text-3xl font-black text-slate-900 mb-2">Welcome Back</h2>
             <p className="text-slate-500 mb-8 font-medium">Log in to manage your workspace and employees.</p>

             {error && <div className="p-4 mb-6 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-xl animate-bounce">{error}</div>}

             <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-1">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                   <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
                      <input 
                        type="email" required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
                        placeholder="your@email.com"
                      />
                   </div>
                </div>
                <div className="space-y-1">
                   <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                      <button type="button" className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Forgot?</button>
                   </div>
                   <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18}/>
                      <input 
                        type="password" required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
                        placeholder="••••••••"
                      />
                   </div>
                </div>

                <button 
                  disabled={loading}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-emerald-700 shadow-xl shadow-emerald-200 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {loading ? 'Authenticating...' : 'Sign In To Dashboard'} <ArrowRight size={18} />
                </button>
             </form>

             <div className="mt-10 pt-10 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                   <ShieldCheck size={16}/>
                   <span className="text-[10px] font-bold uppercase">Enterprise Secure</span>
                </div>
                <p className="text-[10px] font-bold text-slate-300">v2.4.0 • Built for Scale</p>
             </div>
          </div>

          <div className="hidden lg:block relative bg-emerald-600 p-16">
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
             <div className="relative h-full flex flex-col justify-end text-white">
                <div className="bg-white/20 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                   <p className="text-2xl font-bold leading-tight mb-4">"The best HR management system we've ever used. Simple, fast, and powerful."</p>
                   <div className="flex items-center gap-3">
                      <img src="https://picsum.photos/seed/sarah/50" className="h-10 w-10 rounded-full border-2 border-white/50" alt=""/>
                      <div>
                         <p className="font-bold">Sarah Johnson</p>
                         <p className="text-xs text-emerald-100">Director of People Ops @ Acme Inc</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default LoginPage;
