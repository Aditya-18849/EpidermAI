import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  LogOut, ArrowLeft, Loader2, User, Lock, ScanFace,
  Activity, ArrowRight, ShieldCheck, Eye, EyeOff,
  Camera, Image as ImageIcon, Upload, FileText, LayoutDashboard,
  AlertCircle, AlertTriangle, CheckCircle2, RefreshCcw, Copy,
  Check, Share2, ClipboardList, HeartPulse, History as HistoryIcon,
  Plus, Settings, Bell, ChevronRight, TrendingUp, TrendingDown,
  Minus, Sparkles, Calendar, Droplets, Sun, Moon, MoveHorizontal,
  Maximize2, X, ScanLine, Search, Download, FileJson, Database,
  Globe, ChevronDown, Flame, Info, Lightbulb, Utensils, Smile,
  HandMetal, LayoutGrid, MessageSquare, Send, Bot
} from 'lucide-react';

// --- GEMINI API CONFIGURATION ---
const apiKey = ""; // API Key injected by environment

const callGemini = async (prompt) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response at this time. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the AI service. Please check your internet connection or try again later.";
  }
};

// --- MOCK DATA & UTILITIES ---

// 1. Languages & Translations Mock
const languages = { en: 'English', es: 'Español', fr: 'Français' };
const translations = {
  en: {
    welcomeToEpidermAI: 'Advanced Dermatological Analysis',
    noDataLeaves: 'No data leaves your device',
    username: 'Username',
    password: 'Password',
    signIn: 'Sign In',
    continueAsGuest: 'Continue as Guest',
    yourName: 'Your Name',
    capturePhoto: 'Capture Photo',
    takePhoto: 'Take Photo',
    cameraUnavailable: 'Camera unavailable',
    analyzing: 'Analyzing Skin Texture',
    guidelines: 'Guidelines',
    uploadImage: 'Upload Image',
    dashboard: 'Dashboard',
    signOut: 'Sign Out',
    loggedInAs: 'Logged in as',
    analysisResults: 'Analysis Results',
    skinType: 'Skin Type',
    possibleCondition: 'Possible Condition',
    confidence: 'Confidence',
    learnMore: 'Learn More',
    analyzeAnother: 'Analyze Another',
    copyJSON: 'Copy Data',
    note: 'Important Note',
    demoNote: 'This is a demo AI analysis.',
    skinProgressTracker: 'Skin Progress Tracker',
    startAnalyzing: 'Start your first scan to track trends.',
    noAnalysisHistory: 'No Analysis History',
    totalAnalysesCount: 'Total Analyses',
    appTitle: 'EpidermAI',
    appTagline: 'AI Powered Dermatology',
    analyzer: 'Analyzer',
    progress: 'Progress',
    goBack: 'Go Back',
    back: 'Back',
    symptoms: 'Symptoms',
    causes: 'Causes',
    treatments: 'Treatments',
    prevention: 'Prevention',
    whenToSeeDr: 'When to see a Doctor',
    disclaimer: 'Disclaimer',
    medicalDisclaimer: 'Not a medical diagnosis. Consult a professional.',
    aiAssistant: 'AI Assistant',
    askAi: 'Ask AI Assistant',
    aiDisclaimer: 'AI responses are for informational purposes only.',
  }
};

const t = (key, lang = 'en') => {
  return translations['en'][key] || key; // Fallback to English or key
};

// 2. Storage & History Utilities
const getHistory = () => {
  try {
    return JSON.parse(localStorage.getItem('epidermai_history') || '[]');
  } catch { return []; }
};

const addToHistory = (result) => {
  const history = getHistory();
  const newItem = {
    ...result,
    id: Date.now().toString(),
    timestamp: new Date().toISOString()
  };
  localStorage.setItem('epidermai_history', JSON.stringify([newItem, ...history]));
  return newItem;
};

const calculateSeverityTrend = (history) => {
  if (history.length < 2) return { trend: 0, status: 'Stable' };
  // Mock trend calculation
  return { trend: 15, status: 'Improving' };
};

const getRecentTrend = (history) => {
  return history.slice(0, 7).reverse(); // Last 7 items
};

// 3. Mock API
const analyzeImage = async (file) => {
  // Simulate AI Processing time
  await new Promise(resolve => setTimeout(resolve, 2500));

  // Random result generator for demo
  const conditions = [
    { disease: 'None detected', skinType: 'Normal', confidence: 98 },
    { disease: 'Acne', skinType: 'Oily', confidence: 89 },
    { disease: 'Eczema', skinType: 'Dry', confidence: 92 },
    { disease: 'Rosacea', skinType: 'Sensitive', confidence: 85 },
    { disease: 'Psoriasis', skinType: 'Combination', confidence: 94 }
  ];

  const randomResult = conditions[Math.floor(Math.random() * conditions.length)];
  return { ...randomResult, analyzedAt: new Date().toISOString() };
};

// 4. Recommendations Data
const getAllRecommendations = () => [
  { id: 1, title: 'Hydration Focus', condition: 'Dry Skin', tips: ['Drink 3L water', 'Use Hyaluronic Acid'] },
  { id: 2, title: 'Sun Protection', condition: 'General', tips: ['Apply SPF 50', 'Wear hat outdoors'] },
];


// --- COMPONENTS ---

// 1. Language Selector
const LanguageSelector = ({ currentLanguage, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code) => {
    onLanguageChange(code);
    setIsOpen(false);
  };

  const currentLabel = languages[currentLanguage] || 'Language';

  return (
    <div className="relative z-50" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 ${isOpen ? 'bg-slate-800 border-indigo-500/50 text-indigo-300' : 'bg-slate-900/50 border-slate-700/50 text-slate-400 hover:text-slate-200'}`}
      >
        <Globe size={18} className={isOpen ? 'text-indigo-400' : 'text-slate-500'} />
        <span className="text-sm font-medium uppercase tracking-wider hidden sm:block">{currentLabel}</span>
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="py-1">
            {Object.entries(languages).map(([code, name]) => (
              <button
                key={code}
                onClick={() => handleSelect(code)}
                className={`w-full text-left px-4 py-3 text-sm flex items-center justify-between group hover:bg-slate-800 ${currentLanguage === code ? 'text-indigo-400' : 'text-slate-400'}`}
              >
                <span className="font-medium">{name}</span>
                {currentLanguage === code && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// 2. Login Component
const Login = ({ onLogin, language, onLanguageChange }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeField, setActiveField] = useState(null);

  function handleSubmit(e) {
    e && e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const user = { username: username.trim() || 'Guest User' };
      localStorage.setItem('epidermai_user', JSON.stringify(user));
      onLogin(user);
    }, 800);
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-3xl overflow-hidden relative z-10">
        <div className="absolute top-4 right-4 z-20">
          <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />
        </div>

        <div className="pt-12 pb-8 px-8 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 flex items-center justify-center shadow-lg">
              <ScanFace size={32} className="text-emerald-400" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-100 tracking-tight mb-2">Epiderm<span className="text-emerald-400">AI</span></h2>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">{t('welcomeToEpidermAI', language)}</p>
        </div>

        <div className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 ml-1 uppercase tracking-wider">{t('username', language)}</label>
              <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-slate-950/50 transition-all duration-300 ${activeField === 'username' ? 'border-emerald-500/50 shadow-[0_0_0_4px_rgba(16,185,129,0.1)]' : 'border-slate-800 hover:border-slate-700'}`}>
                <User size={20} className={activeField === 'username' ? 'text-emerald-400' : 'text-slate-500'} />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} onFocus={() => setActiveField('username')} onBlur={() => setActiveField(null)} placeholder={t('yourName', language)} className="bg-transparent border-none outline-none text-slate-200 w-full placeholder:text-slate-600" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 ml-1 uppercase tracking-wider">{t('password', language)}</label>
              <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-slate-950/50 transition-all duration-300 ${activeField === 'password' ? 'border-emerald-500/50 shadow-[0_0_0_4px_rgba(16,185,129,0.1)]' : 'border-slate-800 hover:border-slate-700'}`}>
                <Lock size={20} className={activeField === 'password' ? 'text-emerald-400' : 'text-slate-500'} />
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} onFocus={() => setActiveField('password')} onBlur={() => setActiveField(null)} placeholder="••••••••" className="bg-transparent border-none outline-none text-slate-200 w-full placeholder:text-slate-600" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-slate-500 hover:text-slate-300 transition-colors">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
              {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{t('signIn', language)} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>

          <button onClick={handleSubmit} className="w-full mt-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 text-slate-300 font-medium py-3 rounded-xl transition-colors text-sm">
            {t('continueAsGuest', language)}
          </button>
        </div>
      </div>
    </div>
  );
};

// 3. Camera Component
const CameraUpload = ({ user, language, onResult, onDashboard }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let stream;
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setStreaming(true);
        }
      } catch (e) {
        setError('Camera access denied. Please upload a file instead.');
      }
    }
    start();
    return () => { if (stream) stream.getTracks().forEach(t => t.stop()); };
  }, []);

  function capture() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      await analyzeBlob(blob);
    }, 'image/jpeg', 0.95);
  }

  async function analyzeBlob(blob) {
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeImage(blob);
      addToHistory(res);
      onResult(res);
    } catch (e) {
      setError('Analysis failed: ' + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function onFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setLoading(true);
    setError(null);
    try {
      const res = await analyzeImage(f);
      addToHistory(res);
      onResult(res);
    } catch (e) {
      setError('Upload analysis failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md flex justify-between items-center mb-6 px-2">
        <button onClick={onDashboard} className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors">
          <LayoutDashboard size={20} />
        </button>
        <div className="flex flex-col items-end">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t('loggedInAs', language)}</span>
          <span className="text-sm font-semibold text-slate-100">{user.username}</span>
        </div>
      </div>

      <div className="relative w-full max-w-md aspect-[3/4] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 ring-1 ring-slate-700/50">
        <video ref={videoRef} className={`w-full h-full object-cover transition-opacity duration-300 ${loading ? 'opacity-50 blur-sm' : 'opacity-100'}`} playsInline muted />
        {streaming && !loading && (
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="w-full h-full border-2 border-slate-500/20 relative">
              <div className="absolute top-1/3 w-full h-px bg-slate-500/20"></div>
              <div className="absolute top-2/3 w-full h-px bg-slate-500/20"></div>
              <div className="absolute left-1/3 h-full w-px bg-slate-500/20"></div>
              <div className="absolute left-2/3 h-full w-px bg-slate-500/20"></div>
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-emerald-500 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-emerald-500 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-emerald-500 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-emerald-500 rounded-br-lg"></div>
            </div>
          </div>
        )}
        {!streaming && !loading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-slate-400">
            <Camera size={48} className="mb-4 opacity-50" />
            <p>{t('cameraUnavailable', language)}</p>
          </div>
        )}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <Loader2 size={48} className="text-emerald-400 animate-spin relative z-10" />
            <p className="mt-4 text-emerald-300 font-medium tracking-wide animate-pulse">{t('analyzing', language)}...</p>
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 right-4 bg-red-500/10 border border-red-500/50 backdrop-blur-md p-3 rounded-xl flex items-start gap-3 z-30">
            <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-200">{error}</p>
          </div>
        )}
      </div>

      <div className="w-full max-w-md mt-8 grid grid-cols-3 gap-4 items-center">
        <div className="flex justify-center"></div>
        <div className="flex justify-center -mt-12">
          <button onClick={capture} disabled={!streaming || loading} className="relative group disabled:opacity-50 disabled:cursor-not-allowed">
            <div className="absolute inset-0 bg-emerald-500 blur-md opacity-40 group-hover:opacity-60 transition-opacity rounded-full"></div>
            <div className="relative w-20 h-20 bg-slate-900 rounded-full border-4 border-emerald-500 flex items-center justify-center shadow-xl group-active:scale-95 transition-transform">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                <Camera size={32} className="text-slate-900" />
              </div>
            </div>
          </button>
        </div>
        <div className="flex justify-center">
          <label className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="p-3 rounded-full bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-blue-400 transition-all">
              <Upload size={20} />
            </div>
            <span className="text-[10px] text-slate-500 font-medium">{t('uploadImage', language)}</span>
            <input type="file" accept="image/*" onChange={onFile} className="hidden" />
          </label>
        </div>
      </div>
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

// 4. Results Component with AI Feature
const Results = ({ result, language, onBack, onViewDiseaseInfo }) => {
  const [copied, setCopied] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const getTheme = () => {
    const disease = result?.disease?.toLowerCase() || '';
    if (disease.includes('none') || disease.includes('healthy')) {
      return { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: ShieldCheck, status: 'Healthy' };
    }
    if (disease.includes('acne') || disease.includes('rosacea')) {
      return { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: Activity, status: 'Moderate' };
    }
    return { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: AlertTriangle, status: 'Attention' };
  };

  const theme = getTheme();
  const Icon = theme.icon;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleGetAiAnalysis = async () => {
    setIsAiLoading(true);
    const prompt = `I have completed a skin analysis. The result is ${result.disease} with a confidence of ${result.confidence}%. My skin type is ${result.skinType}. Please provide a 2-3 sentence personalized summary of what this means and one immediate actionable tip. Keep it encouraging but professional.`;
    const response = await callGemini(prompt);
    setAiAnalysis(response);
    setIsAiLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
        <button
          onClick={onBack}
          className="absolute -top-16 left-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all z-10"
        >
          <ArrowLeft size={20} />
          <span className="font-medium text-sm">{t('back', language)}</span>
        </button>
        <div className={`relative overflow-hidden rounded-3xl border ${theme.border} bg-slate-900 shadow-2xl`}></div>
        <div className="relative z-10 p-8 flex flex-col items-center text-center">
          <div className={`mb-6 px-4 py-1.5 rounded-full border ${theme.border} ${theme.bg} backdrop-blur-md`}>
            <span className={`text-xs font-bold uppercase tracking-widest ${theme.color}`}>{theme.status} Detected</span>
          </div>
          <div className={`mb-6 p-4 rounded-full ${theme.bg} ring-1 ring-inset ${theme.border}`}>
            <Icon size={48} className={theme.color} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100 mb-2">{result.disease}</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-[260px]">AI Analysis identified traits consistent with this condition.</p>
          <div className="grid grid-cols-2 gap-4 w-full mb-6">
            <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden group">
              <span className="text-xs text-slate-500 uppercase font-bold mb-1">{t('confidence', language)}</span>
              <div className="flex items-baseline gap-1">
                <span className={`text-2xl font-bold ${theme.color}`}>{result.confidence}</span>
                <span className="text-sm text-slate-500">%</span>
              </div>
            </div>
            <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
              <span className="text-xs text-slate-500 uppercase font-bold mb-1">{t('skinType', language)}</span>
              <span className="text-lg font-semibold text-slate-200 capitalize">{result.skinType}</span>
            </div>
          </div>

          {/* AI Analysis Section */}
          <div className="w-full">
            {!aiAnalysis ? (
              <button
                onClick={handleGetAiAnalysis}
                disabled={isAiLoading}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {isAiLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                {isAiLoading ? 'Generating...' : '✨ Get AI Insights'}
              </button>
            ) : (
              <div className="bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 text-left animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-center gap-2 mb-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                  <Sparkles size={12} /> AI Analysis
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{aiAnalysis}</p>
              </div>
            )}
          </div>

        </div>
        <div className="p-4 bg-slate-950/30 border-t border-slate-800 flex flex-col gap-3">
          <button onClick={onViewDiseaseInfo} className={`w-full py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 group transition-all duration-300 ${theme.status === 'Healthy' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-blue-600 hover:bg-blue-500'}`}>
            <FileText size={20} />
            {t('learnMore', language)}
            <ArrowRight size={18} className="opacity-70 group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <button onClick={onBack} className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors flex items-center justify-center gap-2">
              <RefreshCcw size={18} />
              {t('analyzeAnother', language)}
            </button>
            <button onClick={handleCopy} className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors border border-slate-700 hover:border-slate-600">
              {copied ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Disease Info Page
const DiseaseInfoPage = ({ result, language, onBack }) => {
  const info = {
    title: result.disease,
    description: `Detailed clinical information about ${result.disease} would appear here. This is a demo placeholder.`,
    severity: result.disease === 'None detected' ? 'Good' : 'Moderate',
    symptoms: ['Redness', 'Itching', 'Dryness'],
    causes: ['Genetics', 'Environment', 'Diet'],
    treatment: ['Moisturize', 'Consult Dermatologist', 'Avoid triggers'],
    prevention: ['Sunscreen', 'Gentle Cleansing', 'Hydration'],
    whenToSeeDoctor: 'If symptoms persist for more than 2 weeks.'
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-10">
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft size={20} /><span className="font-medium text-sm">{t('back', language)}</span>
        </button>
      </div>
      <div className="max-w-xl mx-auto px-4 pt-6 space-y-6">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-indigo-500/10 p-6">
          <h1 className="text-2xl font-bold text-white mb-2">{info.title}</h1>
          <p className="text-slate-300 text-sm">{info.description}</p>
        </div>
        <div className="space-y-4">
          {[
            { title: t('symptoms', language), items: info.symptoms, icon: Activity },
            { title: t('treatments', language), items: info.treatment, icon: CheckCircle2 }
          ].map((section, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <h3 className="flex items-center gap-2 font-bold text-slate-200 mb-3">
                <section.icon size={18} className="text-indigo-400" /> {section.title}
              </h3>
              <ul className="space-y-2">
                {section.items.map((item, i) => <li key={i} className="text-sm text-slate-400 flex items-start gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-600"></span>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 6. Health Score Dashboard Component
const HealthScoreDashboard = ({ language }) => {
  const [score, setScore] = useState(0);
  useEffect(() => {
    setTimeout(() => setScore(85), 500); // Animation simulation
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-100">Skin Health Index</h2>
          <p className="text-xs text-slate-500">Based on recent analysis</p>
        </div>
        <HeartPulse className="text-emerald-400" />
      </div>
      <div className="flex items-center gap-8">
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="#34d399" strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (283 * score) / 100} className="transition-all duration-1000 ease-out" />
          </svg>
          <span className="absolute text-3xl font-bold text-emerald-400">{score}</span>
        </div>
        <div>
          <div className="mb-4">
            <p className="text-xs text-slate-500 uppercase font-bold">Status</p>
            <p className="text-lg font-semibold text-emerald-400">Excellent</p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Trend</p>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-semibold"><TrendingUp size={16} /> Improving</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 7. Skin Care Routine
const SkinCareRoutine = ({ language, disease = 'None detected' }) => {
  const [completed, setCompleted] = useState({});
  const steps = [
    { id: 1, text: 'Gentle Cleanser', sub: 'Morning & Night', icon: Droplets },
    { id: 2, text: 'Vitamin C Serum', sub: 'Morning', icon: Sun },
    { id: 3, text: 'Moisturizer', sub: 'Hydration lock', icon: Sparkles },
    { id: 4, text: 'SPF 50+', sub: 'Protection', icon: ShieldCheck }
  ];

  const toggle = (id) => setCompleted(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
      <h2 className="text-xl font-bold text-slate-100 mb-4">Daily Routine</h2>
      <div className="space-y-3">
        {steps.map(step => (
          <div key={step.id} onClick={() => toggle(step.id)} className={`flex items-center gap-4 p-4 rounded-2xl border cursor-pointer transition-all ${completed[step.id] ? 'bg-slate-900/30 border-slate-800/50' : 'bg-slate-900 border-slate-800 hover:border-slate-700'}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${completed[step.id] ? 'bg-slate-800 text-slate-600' : 'bg-indigo-500/10 text-indigo-400'}`}>
              <step.icon size={20} />
            </div>
            <div className="flex-1">
              <h4 className={`text-sm font-semibold ${completed[step.id] ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{step.text}</h4>
              <p className="text-xs text-slate-500">{step.sub}</p>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${completed[step.id] ? 'bg-indigo-500 border-transparent' : 'border-slate-600'}`}>
              {completed[step.id] && <Check size={14} className="text-white" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 8. Daily Wellness Tips
const DailyWellnessTips = ({ language }) => (
  <div className="space-y-4">
    {[
      { icon: Droplets, title: 'Hydration', text: 'Drink 8 glasses of water today.', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
      { icon: Moon, title: 'Sleep', text: 'Aim for 7-8 hours of sleep for skin repair.', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
      { icon: Sun, title: 'Sun Safety', text: 'UV Index is High today. Reapply SPF.', color: 'text-amber-400', bg: 'bg-amber-500/10' }
    ].map((tip, i) => (
      <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tip.bg} ${tip.color}`}>
          <tip.icon size={24} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-200">{tip.title}</h4>
          <p className="text-xs text-slate-400">{tip.text}</p>
        </div>
      </div>
    ))}
  </div>
);

// 9. Photo Comparison
const PhotoComparison = ({ language }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center">
    <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-700">
      <HistoryIcon size={32} className="text-slate-500" />
    </div>
    <h3 className="text-lg font-bold text-slate-200">Not Enough Data</h3>
    <p className="text-sm text-slate-500 mt-2">Complete at least two scans to compare progress.</p>
  </div>
);

// 10. Export Report
const ExportReport = ({ language }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400"><FileText size={24} /></div>
      <div>
        <h3 className="text-lg font-bold text-slate-100">Medical Reports</h3>
        <p className="text-xs text-slate-400">Export data for your dermatologist</p>
      </div>
    </div>
    <div className="grid gap-4">
      <button className="flex items-center p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-all">
        <div className="p-3 bg-slate-900 rounded-lg text-indigo-400"><Download size={24} /></div>
        <div className="ml-4 text-left">
          <h4 className="text-sm font-semibold text-slate-200">Clinical Summary (PDF)</h4>
          <p className="text-xs text-slate-500">For doctor visits</p>
        </div>
      </button>
      <button className="flex items-center p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-all">
        <div className="p-3 bg-slate-900 rounded-lg text-emerald-400"><FileJson size={24} /></div>
        <div className="ml-4 text-left">
          <h4 className="text-sm font-semibold text-slate-200">Raw Data (JSON)</h4>
          <p className="text-xs text-slate-500">Full backup</p>
        </div>
      </button>
    </div>
  </div>
);

// 11. Skin Progress Tracker (Full Page)
const SkinProgressTracker = ({ language, onBack }) => {
  const history = getHistory();
  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen pb-10">
      <div className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4 mb-6">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-100">{t('skinProgressTracker', language)}</h2>
            <p className="text-xs text-slate-500">History & Trends</p>
          </div>
        </div>
      </div>
      <div className="px-4 space-y-4">
        {history.length === 0 ? (
          <div className="text-center py-20 text-slate-500">No history available yet.</div>
        ) : (
          history.map((h, i) => (
            <div key={i} className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-200">{h.disease}</p>
                <p className="text-xs text-slate-500">{new Date(h.timestamp).toLocaleDateString()}</p>
              </div>
              <span className="text-emerald-400 font-bold">{h.confidence}%</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// 13. AI Assistant Component
const GeminiAssistant = ({ language }) => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hello! I am your EpidermAI Assistant. I can help you understand your skin conditions, suggest ingredients, or explain skincare routines. How can I help today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now(), role: 'user', text: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    const responseText = await callGemini(`You are a helpful, professional dermatology assistant. Keep answers concise (under 100 words) and safe. User asks: ${inputText}`);

    const aiMessage = { id: Date.now() + 1, role: 'ai', text: responseText };
    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[600px] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white">
          <Bot size={20} />
        </div>
        <div>
          <h3 className="font-bold text-slate-100">Epiderm Assistant</h3>
          <p className="text-xs text-slate-400 flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full"></span> Online • Powered by Gemini</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none flex gap-1">
              <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></span>
              <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your skin..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 placeholder:text-slate-600"
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white p-3 rounded-xl transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-center text-slate-600 mt-2">{t('aiDisclaimer', language)}</p>
      </div>
    </div>
  );
};


// 12. User Dashboard (Main View)
const UserDashboard = ({ language, onNewAnalysis, onViewResult, user }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const history = getHistory();
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'routine', label: 'My Routine', icon: ClipboardList },
    { id: 'wellness', label: 'Wellness', icon: HeartPulse },
    { id: 'assistant', label: 'Assistant', icon: MessageSquare }, // NEW TAB
    { id: 'comparison', label: 'Progress', icon: HistoryIcon },
    { id: 'export', label: 'Reports', icon: FileText },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2"><HealthScoreDashboard language={language} /></div>
              <div className="space-y-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Recent Activity</h3>
                  {history.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 text-sm">No recent scans.</div>
                  ) : (
                    <div className="space-y-3">
                      {history.slice(0, 3).map((item) => (
                        <div key={item.id} onClick={() => onViewResult(item)} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800 cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${item.disease === 'None detected' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                            <p className="text-sm font-semibold text-slate-200">{item.disease}</p>
                          </div>
                          <ChevronRight size={16} className="text-slate-600" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      case 'routine': return history.length > 0 ? <SkinCareRoutine language={language} disease={history[0].disease} /> : <div className="text-center py-20 text-slate-500">Complete a scan to see your routine.</div>;
      case 'wellness': return <DailyWellnessTips language={language} />;
      case 'assistant': return <GeminiAssistant language={language} />; // NEW CONTENT
      case 'comparison': return <PhotoComparison language={language} />;
      case 'export': return <ExportReport language={language} />;
      default: return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200 pb-20 lg:pb-0">
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800 bg-slate-950 fixed h-full z-20">
        <div className="p-6"><h1 className="text-2xl font-bold tracking-tight">Epiderm<span className="text-indigo-500">AI</span></h1></div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-900'}`}>
              <item.icon size={20} /> <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 z-50 px-6 py-4 flex justify-between items-center">
        {navItems.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-1 ${activeTab === item.id ? 'text-indigo-400' : 'text-slate-500'}`}>
            <item.icon size={24} /> <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      <main className="flex-1 lg:ml-64 p-4 lg:p-8">
        <header className="flex justify-between items-center mb-8">
          <div><h2 className="text-2xl font-bold text-white">{navItems.find(i => i.id === activeTab)?.label}</h2></div>
          <div className="flex items-center gap-3">
            <button onClick={onNewAnalysis} className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-indigo-900/20"><Plus size={20} /> <span>New Scan</span></button>
          </div>
        </header>
        <div className="max-w-6xl mx-auto">{renderContent()}</div>
      </main>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState('dashboard');
  const [result, setResult] = useState(null);
  const [viewHistory, setViewHistory] = useState(['dashboard']);
  const [language, setLanguage] = useState(() => localStorage.getItem('epidermai_language') || 'en');

  useEffect(() => {
    const initApp = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const savedUser = localStorage.getItem('epidermai_user');
      if (savedUser) setUser(JSON.parse(savedUser));
      setIsLoading(false);
    };
    initApp();
  }, []);

  useEffect(() => { localStorage.setItem('epidermai_language', language); }, [language]);

  const navigateTo = (newView, data = null) => {
    if (data) setResult(data);
    if (['camera', 'results', 'diseaseinfo', 'progress'].includes(newView)) setViewHistory(prev => [...prev, newView]);
    setView(newView);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    if (viewHistory.length > 1) {
      const newHistory = [...viewHistory];
      newHistory.pop();
      const prevView = newHistory[newHistory.length - 1];
      setViewHistory(newHistory);
      setView(prevView);
      if (prevView === 'dashboard' || prevView === 'camera') setResult(null);
    } else {
      setView('dashboard');
    }
  };

  if (isLoading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><Loader2 size={40} className="text-indigo-500 animate-spin" /></div>;
  if (!user) return <Login onLogin={setUser} language={language} onLanguageChange={setLanguage} />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      <main className="relative min-h-screen animate-in fade-in duration-300">
        {view === 'dashboard' && <UserDashboard user={user} language={language} onNewAnalysis={() => navigateTo('camera')} onViewResult={(item) => navigateTo('results', item)} />}
        {view === 'camera' && <div className="fixed inset-0 z-40 bg-slate-950"><CameraUpload user={user} language={language} onResult={(r) => navigateTo('results', r)} onDashboard={() => navigateTo('dashboard')} /></div>}
        {view === 'results' && result && <div className="min-h-screen pt-20 pb-10 px-4"><Results result={result} language={language} onBack={() => navigateTo('camera')} onViewDiseaseInfo={() => navigateTo('diseaseinfo')} /></div>}
        {view === 'diseaseinfo' && result && <div className="min-h-screen pt-20 pb-10 px-4"><DiseaseInfoPage result={result} language={language} onBack={goBack} /></div>}
        {view === 'progress' && <div className="min-h-screen"><SkinProgressTracker language={language} onBack={() => navigateTo('dashboard')} /></div>}
      </main>
    </div>
  );
}