import { useNavigate } from 'react-router-dom'

// ── tiny inline SVG icons ──────────────────────────────────────────────────
const IconScan     = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>
    <rect x="7" y="7" width="10" height="10" rx="1"/>
  </svg>
)
const IconShield   = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
)
const IconZap      = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-6 h-6">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)
const IconChevron  = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
    <polyline points="9 18 15 12 9 6"/>
  </svg>
)
const IconMicro    = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" opacity=".3"/>
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" opacity=".6"/>
  </svg>
)

// ── Feature card ───────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, delay }) {
  return (
    <div
      className="animate-fade-up animate-fill-both bg-white rounded-3xl p-6 shadow-card
                 hover:shadow-hover hover:-translate-y-1 transition-all duration-300 border border-gray-100"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display font-semibold text-gray-900 text-lg mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  )
}

// ── Step badge ─────────────────────────────────────────────────────────────
function Step({ num, label }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-brand-600 text-white text-sm font-display font-bold
                      flex items-center justify-center flex-shrink-0 shadow-md">
        {num}
      </div>
      <span className="text-gray-700 font-medium">{label}</span>
    </div>
  )
}

// ── Disease tag ────────────────────────────────────────────────────────────
function Tag({ label }) {
  return (
    <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium
                     border border-gray-200">
      {label}
    </span>
  )
}

// ── MAIN ───────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate()

  const diseases = [
    'Eczema', 'Psoriasis', 'Melanoma', 'Acne', 'Rosacea',
    'Vitiligo', 'Ringworm', 'Chickenpox', 'Shingles', 'Warts',
  ]

  return (
    <div className="min-h-screen bg-surface overflow-x-hidden">

      {/* ── NAV ───────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
              <IconMicro />
            </div>
            <span className="font-display font-bold text-gray-900 text-lg tracking-tight">
              Dermato<span className="text-brand-600">AI</span>
            </span>
          </div>
          <button
            onClick={() => navigate('/predict')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white text-sm
                       font-medium hover:bg-brand-700 transition-colors"
          >
            Try Now <IconChevron />
          </button>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        {/* Background blobs */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-brand-100 rounded-full blur-3xl opacity-40 -z-10" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10" />

        {/* Badge */}
        <div className="animate-fade-up animate-fill-both inline-flex items-center gap-2 px-4 py-1.5
                        rounded-full border border-brand-200 bg-brand-50 text-brand-700 text-sm font-medium mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse-dot" />
          Deep Learning · EfficientNet · Real-time Analysis
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up animate-fill-both animation-delay-100
                       font-display font-extrabold text-5xl md:text-6xl lg:text-7xl
                       text-gray-900 leading-[1.08] tracking-tight mb-6">
          Skin Disease<br />
          <span className="text-brand-600">Prediction</span> Made<br />
          Intelligent
        </h1>

        <p className="animate-fade-up animate-fill-both animation-delay-200
                      text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Upload a photo or use your webcam. DermatoAI analyses it using a
          trained deep-learning model and returns an instant prediction with confidence scores.
        </p>

        {/* CTA */}
        <div className="animate-fade-up animate-fill-both animation-delay-300
                        flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/predict')}
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-600 text-white
                       font-display font-semibold text-base shadow-lg shadow-brand-200
                       hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-200
                       hover:-translate-y-0.5 transition-all duration-200"
          >
            Start Analysis
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              <IconChevron />
            </span>
          </button>
          <a
            href="https://www.kaggle.com/datasets/ismailpromus/skin-diseases-image-dataset"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-gray-200
                       text-gray-600 font-medium text-base hover:border-brand-300
                       hover:text-brand-600 transition-colors"
          >
            View Dataset ↗
          </a>
        </div>

        {/* Disease tags */}
        <div className="animate-fade-up animate-fill-both animation-delay-400
                        flex flex-wrap justify-center gap-2 mt-12">
          {diseases.map(d => <Tag key={d} label={d} />)}
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="animate-fade-up animate-fill-both font-display font-bold text-3xl
                       text-gray-900 text-center mb-12">
          How it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            icon={<IconScan />}
            title="Upload or Capture"
            desc="Drag-and-drop an image, click to browse, or use your webcam to take a live photo."
            delay={0}
          />
          <FeatureCard
            icon={<IconZap />}
            title="Instant Prediction"
            desc="EfficientNet-B0 analyses the image in milliseconds and returns a confidence score."
            delay={100}
          />
          <FeatureCard
            icon={<IconShield />}
            title="Top-3 Results"
            desc="See the predicted disease plus the two next most likely conditions with visual bars."
            delay={200}
          />
        </div>

        {/* Steps */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-card p-8 md:p-10
                        flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
          <div className="flex-1">
            <h3 className="font-display font-semibold text-xl text-gray-900 mb-2">
              Simple 3-step flow
            </h3>
            <p className="text-gray-500 text-sm">From upload to results in under 2 seconds.</p>
          </div>
          <div className="flex flex-col gap-4 flex-1">
            <Step num="1" label="Upload a skin image (JPG / PNG)" />
            <Step num="2" label="DermatoAI runs deep-learning inference" />
            <Step num="3" label="Review the predicted class & confidence" />
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
        <span className="font-display font-semibold text-gray-900">DermatoAI</span>
        {' '}· Built for educational purposes only · Not a medical device
      </footer>
    </div>
  )
}
