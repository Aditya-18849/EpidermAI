import React, { useRef, useState, useEffect } from 'react'
import { analyzeImage } from '../api/mockServer'
import { addToHistory } from '../utils/storage'

export default function CameraUpload({ user, onResult, onDashboard }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [streaming, setStreaming] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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
        <div className="instructions">Point your camera at the skin area and capture a clear image.</div>
        <div className="muted small">User: {user.username}</div>
      </div>

      <div className="camera-stage">
        <video ref={videoRef} className="camera-video" playsInline muted />
        {!streaming && <div className="camera-placeholder">Camera unavailable</div>}
      </div>

      <div className="controls">
        <button className="btn neon" onClick={capture} disabled={!streaming || loading}>Capture</button>
        <label className="btn file">
          Upload Image
          <input type="file" accept="image/*" onChange={onFile} />
        </label>
        <button className="btn ghost" onClick={onDashboard}>Dashboard</button>
        <button className="btn ghost" onClick={() => { localStorage.removeItem('epidermai_user'); window.location.reload() }}>Sign Out</button>
      </div>

      {loading && <div className="status">Analyzing image — please wait...</div>}
      {error && <div className="error">{error}</div>}

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  )
}
