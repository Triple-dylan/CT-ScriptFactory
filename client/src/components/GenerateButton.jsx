import { SparklesCore } from './ui/sparkles.jsx';
import { MovingBorder } from './ui/moving-border.jsx';

export default function GenerateButton({ onClick, loading, disabled }) {
  const isReady = !loading && !disabled;

  return (
    <div className="relative group">
      {/* Moving border wrapper — only visible when ready */}
      {isReady && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
          <MovingBorder duration={3000} rx="0" ry="0">
            <div className="h-16 w-16 bg-[radial-gradient(#5c1a1b_40%,transparent_60%)] opacity-[0.8]" />
          </MovingBorder>
        </div>
      )}
      {/* Sparkles background — only visible when ready */}
      {isReady && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
          <SparklesCore
            background="transparent"
            minSize={0.3}
            maxSize={0.8}
            particleDensity={30}
            particleColor="#5c1a1b"
            className="w-full h-full"
          />
        </div>
      )}
      <button
        onClick={onClick}
        disabled={loading || disabled}
        className={`relative w-full py-4 font-semibold text-sm tracking-wide transition-all duration-300 uppercase bg-ct-maroon text-white backdrop-blur-sm ${
          loading
            ? 'cursor-wait opacity-80'
            : disabled
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:bg-ct-maroon-light active:scale-[0.98] shadow-maroon hover:shadow-maroon-lg'
        }`}
        style={{ boxShadow: !loading && !disabled ? '0 2px 16px rgba(92, 26, 27, 0.25), inset 0 1px 0 rgba(255,255,255,0.15)' : undefined }}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </span>
        ) : (
          'Generate Scripts'
        )}
      </button>
    </div>
  );
}
