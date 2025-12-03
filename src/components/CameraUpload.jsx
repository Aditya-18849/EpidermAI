import React, { useRef, useState, useEffect } from 'react'
import { analyzeImage } from '../api/mockServer'
import { addToHistory } from '../utils/storage'
import UploadGuidelines from './UploadGuidelines'
import { t } from '../data/languages'

export default function CameraUpload({ user, language, onResult, onDashboard }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [streaming, setStreaming] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showGuidelines, setShowGuidelines] = useState(false)

  useEffect(() => {
    let stream
    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
        videoRef.current.srcObject = stream
        await videoRef.current.play()
        setStreaming(true)
      } catch (e) {
        setError('Camera access denied or not available — you can upload an image instead.')
      }
    }
    start()
    return () => { if (stream) stream.getTracks().forEach(t => t.stop()) }
  }, [])

  function capture() {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    canvas.toBlob(async (blob) => {
      if (!blob) return
      await analyzeBlob(blob)
    }, 'image/jpeg', 0.95)
  }

  async function analyzeBlob(blob) {
    setLoading(true)
    setError(null)
    try {
      const res = await analyzeImage(new File([blob], 'capture.jpg', { type: 'image/jpeg' }))
      addToHistory(res)
      onResult(res)
    } catch (e) {
      setError('Analysis failed: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  async function onFile(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    setLoading(true)
    setError(null)
    try {
      const res = await analyzeImage(f)
      addToHistory(res)
      onResult(res)
    } catch (e) {
      setError('Upload analysis failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="camera-card">
      <div className="camera-top">
        <div className="instructions">{t('capturePhoto', language)} — {t('takePhoto', language)}</div>
        <div className="muted small">{t('loggedInAs', language)}: {user.username}</div>
      </div>

      <div className="camera-stage">
        <video ref={videoRef} className="camera-video" playsInline muted />
        {!streaming && <div className="camera-placeholder">{t('cameraUnavailable', language)}</div>}
      </div>

      <div className="controls">
        <button className="btn neon" onClick={capture} disabled={!streaming || loading}>{t('capturePhoto', language)}</button>
        <label className="btn file">
          {t('uploadImage', language)}
          <input type="file" accept="image/*" onChange={onFile} />
        </label>
        <button className="btn ghost" onClick={() => setShowGuidelines(true)}>{t('guidelines', language)}</button>
        <button className="btn ghost" onClick={onDashboard}>{t('dashboard', language)}</button>
        <button className="btn ghost" onClick={() => { localStorage.removeItem('epidermai_user'); window.location.reload() }}>{t('signOut', language)}</button>
      </div>

      {loading && <div className="status">{t('analyzing', language)}...</div>}
      {error && <div className="error">{error}</div>}

      {showGuidelines && <UploadGuidelines language={language} onClose={() => setShowGuidelines(false)} />}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  )
}
