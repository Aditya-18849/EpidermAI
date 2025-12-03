import React, { useState } from 'react';
import { User, Lock, ArrowRight, ShieldCheck, ScanFace, Eye, EyeOff, Activity } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import { t } from '../data/languages';

export default function Login({ onLogin, language, onLanguageChange }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeField, setActiveField] = useState(null);

  function handleSubmit(e) {
    e && e.preventDefault();
    setIsLoading(true);
    
    // Simulate network delay for better UX feel (prevent jarring transitions)
    setTimeout(() => {
      const user = { username: username.trim() || 'Guest User' };
      localStorage.setItem('epidermai_user', JSON.stringify(user));
      onLogin(user);
    }, 800);
  }

  function handleGuestLogin() {
    setUsername('Guest');
    // We call a separate handler to skip the form validation visual flow
    const user = { username: 'Guest User' };
    localStorage.setItem('epidermai_user', JSON.stringify(user));
    onLogin(user);
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* --- Ambient Background Effects --- */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* --- Main Card --- */}
      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-3xl overflow-hidden relative z-10">
        
        {/* Top Bar (Language) */}
        <div className="absolute top-4 right-4 z-20">
          <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />
        </div>

        {/* --- Header Section --- */}
        <div className="pt-12 pb-8 px-8 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 flex items-center justify-center shadow-lg">
              <ScanFace size={32} className="text-emerald-400" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-slate-900 rounded-full p-1 border border-slate-800">
                <Activity size={16} className="text-emerald-400" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-slate-100 tracking-tight mb-2">
            Epiderm<span className="text-emerald-400">AI</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            {t('welcomeToEpidermAI', language)}
          </p>
        </div>

        {/* --- Form Section --- */}
        <div className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Username Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 ml-1 uppercase tracking-wider">
                {t('username', language)}
              </label>
              <div 
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-slate-950/50 transition-all duration-300
                  ${activeField === 'username' ? 'border-emerald-500/50 shadow-[0_0_0_4px_rgba(16,185,129,0.1)]' : 'border-slate-800 hover:border-slate-700'}
                `}
              >
                <User size={20} className={activeField === 'username' ? 'text-emerald-400' : 'text-slate-500'} />
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setActiveField('username')}
                  onBlur={() => setActiveField(null)}
                  placeholder={t('yourName', language)}
                  className="bg-transparent border-none outline-none text-slate-200 w-full placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 ml-1 uppercase tracking-wider">
                {t('password', language)}
              </label>
              <div 
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-slate-950/50 transition-all duration-300
                  ${activeField === 'password' ? 'border-emerald-500/50 shadow-[0_0_0_4px_rgba(16,185,129,0.1)]' : 'border-slate-800 hover:border-slate-700'}
                `}
              >
                <Lock size={20} className={activeField === 'password' ? 'text-emerald-400' : 'text-slate-500'} />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setActiveField('password')}
                  onBlur={() => setActiveField(null)}
                  placeholder="••••••••"
                  className="bg-transparent border-none outline-none text-slate-200 w-full placeholder:text-slate-600"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Primary Action */}
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {t('signIn', language)} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-slate-900 px-2 text-slate-600 font-medium">Or continue with</span>
            </div>
          </div>

          {/* Guest Action */}
          <button 
            onClick={handleGuestLogin}
            className="w-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {t('continueAsGuest', language)}
          </button>
        </div>

        {/* --- Trust Badge Footer --- */}
        <div className="bg-emerald-900/10 border-t border-emerald-500/10 p-4 flex items-center justify-center gap-2 text-emerald-400/80">
          <ShieldCheck size={16} />
          <span className="text-xs font-medium tracking-wide">
            {t('noDataLeaves', language)}
          </span>
        </div>

      </div>
      
      {/* Copyright/Footer Text */}
      <div className="absolute bottom-6 text-slate-600 text-xs font-medium">
        © 2024 EpidermAI • Secure Health Technology
      </div>
    </div>
  );
}