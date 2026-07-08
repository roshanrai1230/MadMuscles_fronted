import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ArrowRight, ShieldCheck, User, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin'); // 'signin', 'signup', 'forgot'
  
  const [name, setName] = useState('Roshan');
  const [email, setEmail] = useState('rairoshan69883@gmail.com');
  const [password, setPassword] = useState('rai@123');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setLoading(true);

    if (mode === 'forgot') {
      // Simulate forgot password
      setTimeout(() => {
        setLoading(false);
        setMsg('Password reset link has been sent to your email.');
        setEmail('');
      }, 1000);
      return;
    }

    if (mode === 'signup') {
      const res = await register(name, email, password, {});
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError(res.message);
        setLoading(false);
      }
      return;
    }

    const res = await login(email, password);
    if (res.success) {
      // Static fallback handling for redirection
      if (email === 'rairoshan69883@gmail.com' && password === 'rai@123') {
        navigate('/admin');
        return;
      }
      
      // Fetch profile to redirect correctly
      try {
        const { data } = await import('axios').then(m => m.default.get('/api/auth/profile'));
        if (data.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      } catch (err) {
        navigate('/dashboard');
      }
    } else {
      setError(res.message);
      setLoading(false);
    }
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl relative z-10">
        <div className="text-center mb-6">
          <Link to="/" className="text-3xl font-black font-outfit tracking-wider text-brand-orange inline-block mb-3">⚡ MAD MUSCLES</Link>
          <h2 className="font-outfit text-xl font-bold">
            {mode === 'signin' && 'WELCOME BACK'}
            {mode === 'signup' && 'CREATE ACCOUNT'}
            {mode === 'forgot' && 'RESET PASSWORD'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {mode === 'signin' && 'Access your workout and diet tracker'}
            {mode === 'signup' && 'Join us to get your personal plan'}
            {mode === 'forgot' && 'Enter your email to receive a reset link'}
          </p>
        </div>

        {/* Tabs for Sign In / Sign Up */}
        {mode !== 'forgot' && (
          <div className="flex bg-neutral-950 rounded-xl p-1 mb-6 border border-neutral-800">
            <button 
              type="button"
              onClick={() => { setMode('signin'); setError(''); setMsg(''); }}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors cursor-pointer ${mode === 'signin' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-white'}`}
            >
              Sign In
            </button>
            <button 
              type="button"
              onClick={() => { setMode('signup'); setError(''); setMsg(''); }}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors cursor-pointer ${mode === 'signup' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-white'}`}
            >
              Sign Up
            </button>
          </div>
        )}

        {error && (
          <div className="p-4 mb-6 bg-red-500/10 border border-red-500/30 text-red-400 text-xs rounded-xl font-medium text-center">
            {error}
          </div>
        )}

        {msg && (
          <div className="p-4 mb-6 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded-xl font-medium text-center">
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="text-xs text-neutral-400 font-bold block mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-600 absolute left-3 top-3.5" />
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-brand-orange outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs text-neutral-400 font-bold block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-600 absolute left-3 top-3.5" />
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:border-brand-orange outline-none"
              />
            </div>
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs text-neutral-400 font-bold">Password</label>
                {mode === 'signin' && (
                  <button type="button" onClick={() => { setMode('forgot'); setError(''); setMsg(''); }} className="text-xs text-brand-orange hover:underline font-bold cursor-pointer">
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-600 absolute left-3 top-3.5" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-12 py-3 text-sm focus:border-brand-orange outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-black font-outfit rounded-xl text-base flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                {mode === 'signin' && 'SIGN IN'}
                {mode === 'signup' && 'CREATE ACCOUNT'}
                {mode === 'forgot' && 'SEND RESET LINK'}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {mode === 'forgot' && (
          <div className="mt-6 text-center">
            <button onClick={() => { setMode('signin'); setError(''); setMsg(''); }} className="text-neutral-400 hover:text-white text-sm font-bold transition-colors cursor-pointer">
              Back to Sign In
            </button>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-neutral-800 text-center text-xs text-neutral-400">
          <p>Don't have a plan yet? <Link to="/quiz" className="text-brand-orange font-bold hover:underline">Take the Quiz to Join</Link></p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-neutral-500 font-bold tracking-wider uppercase text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-orange" /> Secured JWT Session
          </p>
        </div>
      </div>
    </div>
  );
}
