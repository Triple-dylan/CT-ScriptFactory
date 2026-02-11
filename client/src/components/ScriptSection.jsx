import { useState } from 'react';
import CopyButton from './CopyButton.jsx';

export default function ScriptSection({ title, content, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  if (!content) return null;

  const displayContent = Array.isArray(content) ? content.join('\n') : content;

  return (
    <div className="glass-inner overflow-hidden hover:border-white/50 transition-all duration-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left group transition-all duration-200"
      >
        <span className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-widest group-hover:text-ct-maroon transition-colors">
          {title}
        </span>
        <div className="flex items-center gap-2">
          {open && <CopyButton text={displayContent} />}
          <svg
            className={`w-3.5 h-3.5 text-ct-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="px-4 pb-4 border-t border-white/30">
          <div className="script-content mt-3 text-ct-gray-700">
            {displayContent}
          </div>
        </div>
      )}
    </div>
  );
}
