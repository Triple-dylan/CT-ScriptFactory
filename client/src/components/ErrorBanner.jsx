export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="bg-ct-maroon/10 border border-ct-maroon/30 p-4 flex items-start gap-3 shadow-float">
      <span className="text-ct-maroon text-lg mt-0.5">!</span>
      <div className="flex-1">
        <p className="text-sm text-ct-gray-700">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 text-xs font-medium text-ct-maroon hover:text-ct-maroon-light transition-colors uppercase tracking-wider"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
