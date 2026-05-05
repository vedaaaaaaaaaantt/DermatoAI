const SEVERITY_MAP = {
  high: { label: "High Confidence", color: "emerald" },
  medium: { label: "Moderate Confidence", color: "amber" },
  low: { label: "Low Confidence", color: "rose" },
};

function getSeverity(confidence) {
  if (confidence >= 0.75) return "high";
  if (confidence >= 0.45) return "medium";
  return "low";
}

function ConfidenceBar({ value, color }) {
  const pct = Math.round(value * 100);
  const colorMap = {
    emerald: "from-emerald-400 to-teal-400",
    amber: "from-amber-400 to-orange-400",
    rose: "from-rose-400 to-pink-400",
  };
  return (
    <div className="relative h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
      <div
        className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r ${colorMap[color]} transition-all duration-700 ease-out`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

// Empty state
function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24" className="text-white/15">
          <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div>
        <p className="text-white/40 text-sm font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          No analysis yet
        </p>
        <p className="text-white/20 text-xs mt-1 max-w-[200px] leading-relaxed">
          Upload a skin image and run AI Scan to see your results here
        </p>
      </div>
      <div className="flex gap-2 mt-2">
        {["Acne", "Eczema", "Melanoma"].map((tag) => (
          <span key={tag} className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-white/20 text-[10px]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

// Loading skeleton
function LoadingState() {
  return (
    <div className="flex-1 flex flex-col gap-5 animate-pulse">
      {/* Primary result skeleton */}
      <div className="bg-white/[0.04] rounded-xl p-5 border border-white/[0.06]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="h-3 w-20 bg-white/[0.06] rounded-full mb-2.5" />
            <div className="h-5 w-36 bg-white/[0.08] rounded-full" />
          </div>
          <div className="h-8 w-20 bg-white/[0.06] rounded-lg" />
        </div>
        <div className="h-1.5 bg-white/[0.06] rounded-full" />
        <div className="mt-3 h-3 w-24 bg-white/[0.04] rounded-full" />
      </div>

      {/* Top predictions skeleton */}
      <div>
        <div className="h-3 w-28 bg-white/[0.05] rounded-full mb-3" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/[0.04]">
            <div className="w-5 h-5 rounded bg-white/[0.05]" />
            <div className="flex-1">
              <div className="h-3 bg-white/[0.06] rounded-full mb-1.5" style={{ width: `${70 - i * 10}%` }} />
              <div className="h-1.5 bg-white/[0.04] rounded-full" style={{ width: `${60 - i * 10}%` }} />
            </div>
            <div className="h-3 w-10 bg-white/[0.05] rounded-full" />
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/40 animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
      <p className="text-center text-white/25 text-xs -mt-2">Running analysis…</p>
    </div>
  );
}

// Error state
function ErrorState({ message, onRetry }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-10 text-center">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" className="text-rose-400">
          <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div>
        <p className="text-rose-400 text-sm font-semibold" style={{ fontFamily: "'DM Sans', sans-serif" }}>Analysis Failed</p>
        <p className="text-white/30 text-xs mt-1.5 max-w-[220px] leading-relaxed">{message || "Unable to reach the AI model. Check that your API server is running."}</p>
      </div>
      <button
        onClick={onRetry}
        className="mt-1 px-4 py-2 rounded-lg border border-rose-500/30 text-rose-400 text-xs font-medium hover:bg-rose-500/10 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}

// Results display
function ResultsDisplay({ result }) {
  const severity = getSeverity(result.confidence);
  const { label, color } = SEVERITY_MAP[severity];
  const normalizeConfidence = (c) => {
  return c > 1 ? c : c * 100;
};

  const pct = Math.round(normalizeConfidence(result.confidence));

  const colorTextMap = { emerald: "text-emerald-400", amber: "text-amber-400", rose: "text-rose-400" };
  const colorBgMap = { emerald: "bg-emerald-500/10 border-emerald-500/20", amber: "bg-amber-500/10 border-amber-500/20", rose: "bg-rose-500/10 border-rose-500/20" };

  return (
    <div className="flex flex-col gap-5">
      {/* Primary prediction */}
      <div className="bg-gradient-to-br from-white/[0.04] to-transparent rounded-xl p-5 border border-white/[0.08]">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-white/30 text-[10px] uppercase tracking-widest mb-1.5">Primary Diagnosis</p>
            <p className="text-white font-semibold text-lg leading-tight" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {result.predicted_class}
            </p>
          </div>
          <span className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${colorBgMap[color]} ${colorTextMap[color]}`}>
            {pct}%
          </span>
        </div>

        <ConfidenceBar value={result.confidence} color={color} />

        <div className="flex items-center justify-between mt-2.5">
          <span className={`text-[11px] font-medium ${colorTextMap[color]}`}>{label}</span>
          <span className="text-white/20 text-[10px]">Confidence Score</span>
        </div>
      </div>

      {/* Top predictions */}
      {result.top_predictions && result.top_predictions.length > 0 && (
        <div>
          <p className="text-white/30 text-[10px] uppercase tracking-widest mb-3">Differential Diagnoses</p>
          <div className="space-y-0.5">
            {result.top_predictions.map((pred, idx) => {
              const predPct = Math.round(normalizeConfidence(pred.confidence));
              const predSev = getSeverity(pred.confidence);
              const predColor = SEVERITY_MAP[predSev].color;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 py-2.5 px-1 rounded-lg hover:bg-white/[0.03] transition-colors group"
                >
                  <span className={`text-[11px] font-semibold w-5 text-center ${idx === 0 ? colorTextMap[color] : "text-white/20"}`}>
                    {idx + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/70 text-xs font-medium truncate" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {pred.class}
                    </p>
                    <div className="mt-1">
                      <ConfidenceBar value={pred.confidence} color={predColor} />
                    </div>
                  </div>
                  <span className={`text-xs font-semibold tabular-nums flex-shrink-0 ${colorTextMap[predColor]}`}>
                    {predPct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Disclaimer chip */}
      <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
        <svg width="13" height="13" className="text-amber-400/70 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24">
          <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className="text-amber-400/60 text-[10px] leading-relaxed">
          AI results are for screening purposes only. Always confirm with a licensed dermatologist before clinical decisions.
        </p>
      </div>
    </div>
  );
}

export default function ResultPanel({ result, isLoading, error, onRetry }) {
  return (
    <div className="bg-[#111318] rounded-2xl border border-white/[0.07] p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-white font-semibold text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            AI Results
          </h2>
          <p className="text-white/30 text-xs mt-0.5">
            {result ? "Analysis complete" : isLoading ? "Processing…" : "Awaiting scan"}
          </p>
        </div>
        {result && !isLoading && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <svg width="10" height="10" fill="none" viewBox="0 0 24 24" className="text-emerald-400">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-emerald-400 text-[10px] font-semibold">Done</span>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        {isLoading && <LoadingState />}
        {!isLoading && error && <ErrorState message={error} onRetry={onRetry} />}
        {!isLoading && !error && !result && <EmptyState />}
        {!isLoading && !error && result && <ResultsDisplay result={result} />}
      </div>
    </div>
  );
}
