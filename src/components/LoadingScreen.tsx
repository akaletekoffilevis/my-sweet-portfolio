export function LoadingScreen() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-white dark:bg-zinc-900 text-slate-500">
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="52" stroke="#e2e8f0" strokeWidth="8" />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="#141414"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="80 248"
          className="origin-center animate-spin"
          style={{ animationDuration: '1.2s' }}
        />
        <g className="origin-center animate-pulse" style={{ animationDuration: '1.6s' }}>
          <path d="M44 62 L56 74 L78 48" stroke="#ff4d4d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </svg>
      <div className="flex items-center gap-1.5 text-sm font-medium tracking-wide">
        <span>Chargement</span>
        <span className="flex gap-0.5">
          <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
          <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
          <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
        </span>
      </div>
    </div>
  )
}
