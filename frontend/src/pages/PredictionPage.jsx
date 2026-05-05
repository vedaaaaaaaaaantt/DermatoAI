import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import Webcam from 'react-webcam'
import axios from 'axios'

// ── Icons ──────────────────────────────────────────────────────────────────
const IconUpload   = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-8 h-8">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
)
const IconCamera   = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
)
const IconImage    = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
)
const IconRefresh  = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
)
const IconBack     = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <polyline points="15 18 9 12 15 6"/>
  </svg>
)
const IconSnap     = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="4" fill="currentColor"/>
  </svg>
)
const IconSpinner  = () => (
  <svg className="w-8 h-8 animate-spin text-brand-500" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".2"/>
    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
  </svg>
)
const IconCheck    = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-5 h-5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconMicro    = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" opacity=".3"/>
  </svg>
)

// ── Confidence colour ──────────────────────────────────────────────────────
function confColor(pct) {
  if (pct >= 70) return 'bg-emerald-500'
  if (pct >= 40) return 'bg-amber-400'
  return 'bg-rose-400'
}

// ── Progress bar ───────────────────────────────────────────────────────────
function ConfBar({ label, pct, rank }) {
  return (
    <div className="animate-fade-up animate-fill-both" style={{ animationDelay: `${rank * 80}ms` }}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-700 truncate pr-2">{label}</span>
        <span className="text-sm font-bold text-gray-900 tabular-nums flex-shrink-0">{pct.toFixed(1)}%</span>
      </div>
      <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${confColor(pct)}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

// ── MAIN ───────────────────────────────────────────────────────────────────
export default function PredictionPage() {
  const navigate      = useNavigate()
  const fileInputRef  = useRef(null)
  const webcamRef     = useRef(null)
  const dropRef       = useRef(null)

  const [mode,      setMode]      = useState('upload')   // 'upload' | 'webcam'
  const [preview,   setPreview]   = useState(null)       // data-URL for <img>
  const [fileBlob,  setFileBlob]  = useState(null)       // raw File/Blob
  const [loading,   setLoading]   = useState(false)
  const [result,    setResult]    = useState(null)
  const [error,     setError]     = useState(null)
  const [dragging,  setDragging]  = useState(false)

  // ── helpers ─────────────────────────────────────────────────────────────
  function resetAll() {
    setPreview(null)
    setFileBlob(null)
    setResult(null)
    setError(null)
  }

  function handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please select a valid image file.')
      return
    }
    setResult(null)
    setError(null)
    setFileBlob(file)
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(file)
  }

  // ── drag & drop ─────────────────────────────────────────────────────────
  function onDragOver(e)  { e.preventDefault(); setDragging(true)  }
  function onDragLeave()  { setDragging(false) }
  function onDrop(e) {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    handleFile(file)
  }

  // ── webcam snap ──────────────────────────────────────────────────────────
  const captureWebcam = useCallback(() => {
    const dataUrl = webcamRef.current?.getScreenshot()
    if (!dataUrl) return
    setPreview(dataUrl)
    setResult(null)
    setError(null)
    // convert data-url → Blob
    fetch(dataUrl)
      .then(r => r.blob())
      .then(blob => setFileBlob(new File([blob], 'capture.jpg', { type: 'image/jpeg' })))
  }, [])

  // ── predict ──────────────────────────────────────────────────────────────
  async function runPrediction() {
    if (!fileBlob) return
    setLoading(true)
    setError(null)
    setResult(null)

    const form = new FormData()
    form.append('file', fileBlob)

    try {
      const { data } = await axios.post('/predict', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setResult(data)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Prediction failed. Make sure the backend is running.'
      )
    } finally {
      setLoading(false)
    }
  }

  // ────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-surface">

      {/* ── NAV ─────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-gray-500 hover:text-gray-800 transition-colors text-sm"
          >
            <IconBack /> Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-brand-600 flex items-center justify-center text-white">
              <IconMicro />
            </div>
            <span className="font-display font-bold text-gray-900">
              Dermato<span className="text-brand-600">AI</span>
            </span>
          </div>
          <div className="w-16" />  {/* spacer */}
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* ── PAGE TITLE ───────────────────────────────────────────── */}
        <div className="text-center mb-10 animate-fade-up animate-fill-both">
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-gray-900 mb-2">
            Skin Analysis
          </h1>
          <p className="text-gray-500">Upload a photo or use your webcam to get a prediction</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── LEFT: INPUT PANEL ──────────────────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Tab switcher */}
            <div className="animate-fade-up animate-fill-both animation-delay-100
                            flex rounded-2xl bg-gray-100 p-1 gap-1">
              {[
                { id: 'upload', label: 'Upload Image', icon: <IconImage /> },
                { id: 'webcam', label: 'Use Camera',   icon: <IconCamera /> },
              ].map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => { setMode(id); resetAll() }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
                              text-sm font-medium transition-all duration-200
                              ${mode === id
                                ? 'bg-white text-brand-700 shadow-sm font-semibold'
                                : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {icon} {label}
                </button>
              ))}
            </div>

            {/* Upload zone */}
            {mode === 'upload' && (
              <div className="animate-fade-in animate-fill-both">
                <div
                  ref={dropRef}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative flex flex-col items-center justify-center gap-4
                              h-60 rounded-3xl border-2 border-dashed cursor-pointer
                              transition-all duration-200 select-none
                              ${dragging
                                ? 'border-brand-500 bg-brand-50 scale-[1.01]'
                                : 'border-gray-200 bg-white hover:border-brand-400 hover:bg-brand-50/40'}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-400
                                  flex items-center justify-center">
                    <IconUpload />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-gray-700">
                      {dragging ? 'Drop to upload' : 'Drag & drop an image'}
                    </p>
                    <p className="text-sm text-gray-400 mt-0.5">or click to browse · JPG, PNG, WEBP</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={e => handleFile(e.target.files[0])}
                  />
                </div>
              </div>
            )}

            {/* Webcam zone */}
            {mode === 'webcam' && (
              <div className="animate-fade-in animate-fill-both flex flex-col gap-3">
                <div className="rounded-3xl overflow-hidden bg-gray-900 aspect-video">
                  <Webcam
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    className="w-full h-full object-cover"
                    videoConstraints={{ facingMode: 'environment' }}
                  />
                </div>
                <button
                  onClick={captureWebcam}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl
                             bg-gray-900 text-white font-medium hover:bg-gray-800
                             transition-colors"
                >
                  <IconSnap /> Capture Photo
                </button>
              </div>
            )}

            {/* Preview */}
            {preview && (
              <div className="animate-fade-in animate-fill-both">
                <div className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-card">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full max-h-72 object-cover"
                  />
                  <button
                    onClick={resetAll}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-md
                               text-gray-600 flex items-center justify-center
                               hover:bg-gray-50 transition-colors"
                  >
                    <IconRefresh />
                  </button>
                </div>

                <button
                  onClick={runPrediction}
                  disabled={loading}
                  className="mt-4 w-full flex items-center justify-center gap-2
                             py-4 rounded-2xl bg-brand-600 text-white font-display font-semibold text-base
                             shadow-lg shadow-brand-200 hover:bg-brand-700
                             hover:-translate-y-0.5 hover:shadow-xl
                             disabled:opacity-60 disabled:cursor-not-allowed
                             transition-all duration-200"
                >
                  {loading ? (
                    <><IconSpinner /> Analysing…</>
                  ) : (
                    <><IconCheck /> Run Analysis</>
                  )}
                </button>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="animate-fade-in animate-fill-both
                              p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                ⚠️ {error}
              </div>
            )}
          </div>

          {/* ── RIGHT: RESULTS PANEL ───────────────────────────────── */}
          <div className="flex flex-col gap-4">
            {/* Loading state */}
            {loading && (
              <div className="animate-fade-in animate-fill-both
                              flex flex-col items-center justify-center gap-4
                              h-72 bg-white rounded-3xl border border-gray-100 shadow-card">
                <IconSpinner />
                <p className="text-gray-500 font-medium text-sm">Analysing image…</p>
              </div>
            )}

            {/* Results */}
            {result && !loading && (
              <div className="animate-fade-up animate-fill-both space-y-4">

                {/* Primary prediction */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-6">
                  <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider mb-3">
                    Primary Prediction
                  </p>
                  <div className="flex items-end justify-between gap-4 flex-wrap">
                    <h2 className="font-display font-extrabold text-2xl md:text-3xl text-gray-900 leading-tight">
                      {result.predicted_class}
                    </h2>
                    <div className="text-right">
                      <span
                        className={`inline-block px-4 py-1.5 rounded-full text-white text-lg
                                    font-display font-bold ${confColor(result.confidence)}`}
                      >
                        {result.confidence.toFixed(1)}%
                      </span>
                      <p className="text-xs text-gray-400 mt-1">confidence</p>
                    </div>
                  </div>

                  {/* Confidence ring visual */}
                  <div className="mt-5">
                    <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${confColor(result.confidence)}`}
                        style={{ width: `${result.confidence}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Top-3 */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-6">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-5">
                    Top 3 Predictions
                  </p>
                  <div className="space-y-5">
                    {result.top_predictions.map((p, i) => (
                      <ConfBar key={p.label} label={p.label} pct={p.confidence} rank={i} />
                    ))}
                  </div>
                </div>

                {/* Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-700 text-xs">
                  <strong>Disclaimer:</strong> This is a student project for educational purposes.
                  Not intended for clinical diagnosis. Always consult a qualified dermatologist.
                </div>
              </div>
            )}

            {/* Empty state */}
            {!result && !loading && (
              <div className="animate-fade-in animate-fill-both
                              flex flex-col items-center justify-center gap-3 text-center
                              h-64 bg-white rounded-3xl border border-dashed border-gray-200">
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
                    <path d="M9 17H7A5 5 0 0 1 7 7h2"/>
                    <path d="M15 7h2a5 5 0 0 1 0 10h-2"/>
                    <line x1="8" y1="12" x2="16" y2="12"/>
                  </svg>
                </div>
                <p className="font-medium text-gray-400">Results will appear here</p>
                <p className="text-xs text-gray-300">Upload an image and click Run Analysis</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
