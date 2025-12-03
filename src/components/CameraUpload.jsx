import React, { useRef, useState, useEffect } from 'react';
import { Camera, Image as ImageIcon, Upload, LogOut, FileText, LayoutDashboard, AlertCircle, Loader2 } from 'lucide-react';
import { analyzeImage } from '../api/mockServer';
import { addToHistory } from '../utils/storage';
import UploadGuidelines from './UploadGuidelines';
import { t } from '../data/languages';

export default function CameraUpload({ user, language, onResult, onDashboard }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [streaming, setStreaming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showGuidelines, setShowGuidelines] = useState(false);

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
      // Create a File object from blob to match API expectation
      const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
      const res = await analyzeImage(file);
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

  const handleSignOut = () => {
    localStorage.removeItem('epidermai_user');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      
      {/* --- Top Bar: User Identity & Actions --- */}
      <div className="w-full max-w-md flex justify-between items-center mb-6 px-2">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{t('loggedInAs', language)}</span>
          <span className="text-sm font-semibold text-slate-100">{user.username}</span>
        </div>
        <button 
          onClick={handleSignOut} 
          className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-red-400 transition-colors"
          title={t('signOut', language)}
        >
          <LogOut size={20} />
        </button>
      </div>

      {/* --- Main Camera Card --- */}
      <div className="relative w-full max-w-md aspect-[3/4] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800 ring-1 ring-slate-700/50">
        
        {/* Camera Feed */}
        <video 
          ref={videoRef} 
          className={`w-full h-full object-cover transition-opacity duration-300 ${loading ? 'opacity-50 blur-sm' : 'opacity-100'}`} 
          playsInline 
          muted 
        />

        {/* Viewfinder Overlay (Grid for framing) */}
        {streaming && !loading && (
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="w-full h-full border-2 border-slate-500/20 relative">
              <div className="absolute top-1/3 w-full h-px bg-slate-500/20"></div>
              <div className="absolute top-2/3 w-full h-px bg-slate-500/20"></div>
              <div className="absolute left-1/3 h-full w-px bg-slate-500/20"></div>
              <div className="absolute left-2/3 h-full w-px bg-slate-500/20"></div>
              {/* Corner Brackets for "Scanning" feel */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-emerald-500 rounded-tl-lg"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-emerald-500 rounded-tr-lg"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-emerald-500 rounded-bl-lg"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-emerald-500 rounded-br-lg"></div>
            </div>
          </div>
        )}

        {/* State: Camera Unavailable */}
        {!streaming && !loading && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-slate-400">
                <Camera size={48} className="mb-4 opacity-50" />
                <p>{t('cameraUnavailable', language)}</p>
            </div>
        )}

        {/* State: Loading / Analyzing */}
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
              <Loader2 size={48} className="text-emerald-400 animate-spin relative z-10" />
            </div>
            <p className="mt-4 text-emerald-300 font-medium tracking-wide animate-pulse">{t('analyzing', language)}...</p>
          </div>
        )}

        {/* State: Error */}
        {error && (
          <div className="absolute top-4 left-4 right-4 bg-red-500/10 border border-red-500/50 backdrop-blur-md p-3 rounded-xl flex items-start gap-3 z-30">
            <AlertCircle size={20} className="text-red-400 shrink-0 mt-0.5" />
            <p className="text-sm text-red-200">{error}</p>
          </div>
        )}
      </div>

      {/* --- Action Controls --- */}
      <div className="w-full max-w-md mt-6 grid grid-cols-3 gap-4 items-center">
        
        {/* Left: Utilities */}
        <div className="flex flex-col gap-3 justify-center items-center">
           <button 
            onClick={() => setShowGuidelines(true)}
            className="flex flex-col items-center gap-1 group"
           >
             <div className="p-3 rounded-full bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-emerald-400 transition-all">
               <FileText size={20} />
             </div>
             <span className="text-[10px] text-slate-500 font-medium">{t('guidelines', language)}</span>
           </button>
        </div>

        {/* Center: Primary Capture */}
        <div className="flex justify-center -mt-8"> {/* Negative margin to pop up */}
          <button 
            onClick={capture} 
            disabled={!streaming || loading}
            className="relative group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-emerald-500 blur-md opacity-40 group-hover:opacity-60 transition-opacity rounded-full"></div>
            <div className="relative w-20 h-20 bg-slate-900 rounded-full border-4 border-emerald-500 flex items-center justify-center shadow-xl group-active:scale-95 transition-transform">
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                <Camera size={32} className="text-slate-900" />
              </div>
            </div>
          </button>
        </div>

        {/* Right: Upload & Dashboard */}
        <div className="flex flex-col gap-3 justify-center items-center">
          <label className="flex flex-col items-center gap-1 group cursor-pointer">
              <div className="p-3 rounded-full bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-blue-400 transition-all">
                <Upload size={20} />
              </div>
              <span className="text-[10px] text-slate-500 font-medium">{t('uploadImage', language)}</span>
              <input type="file" accept="image/*" onChange={onFile} className="hidden" />
          </label>
        </div>
      </div>

      {/* Secondary Dashboard Link */}
      <button 
        onClick={onDashboard}
        className="mt-8 flex items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors text-sm"
      >
        <LayoutDashboard size={16} />
        {t('dashboard', language)}
      </button>

      {/* Modals & Hidden Canvas */}
      {showGuidelines && <UploadGuidelines language={language} onClose={() => setShowGuidelines(false)} />}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
}