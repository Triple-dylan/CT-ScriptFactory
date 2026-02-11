import { LENGTHS, CATEGORIES, HOOK_STYLES, TONES } from '../constants/options.js';

function DurationSelect({ options, value, onChange }) {
  return (
    <div className="flex glass-inner divide-x divide-white/30 overflow-hidden">
      {options.map((opt) => {
        const isSelected = String(value) === String(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-2 text-xs font-medium transition-all duration-200 ${
              isSelected
                ? 'bg-ct-maroon text-white shadow-maroon'
                : 'text-ct-gray-500 hover:bg-white/40 hover:text-ct-black'
            }`}
          >
            {opt.value}s
          </button>
        );
      })}
    </div>
  );
}

function PillSelect({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => {
        const optValue = typeof opt === 'object' ? opt.value : opt;
        const optLabel = typeof opt === 'object' ? opt.label : opt;
        const isSelected = String(value) === String(optValue);
        return (
          <button
            key={optValue}
            type="button"
            onClick={() => onChange(optValue)}
            className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 border ${
              isSelected
                ? 'bg-ct-maroon text-white border-ct-maroon'
                : 'glass-btn text-ct-gray-500 hover:border-ct-maroon/30 hover:text-ct-maroon'
            }`}
          >
            {optLabel}
          </button>
        );
      })}
    </div>
  );
}

function ParamRow({ label, icon, children }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="text-ct-maroon/60">{icon}</span>
        <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider">
          {label}
        </label>
      </div>
      {children}
    </div>
  );
}

export default function ParameterPanel({ params, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...params, [key]: key === 'length' ? parseInt(value, 10) : value });
  };

  return (
    <div className="w-full glass-panel p-6 space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-display font-bold text-ct-black tracking-tight">
            Script Parameters
          </h2>
          <span className="text-[10px] text-ct-gray-400 uppercase tracking-widest">Configure</span>
        </div>
        <div className="mt-3 border-t border-white/30" />
      </div>

      {/* Duration */}
      <ParamRow
        label="Duration"
        icon={
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      >
        <DurationSelect
          options={LENGTHS}
          value={params.length}
          onChange={(v) => handleChange('length', v)}
        />
      </ParamRow>

      {/* Category & Hook side by side */}
      <div className="grid grid-cols-2 gap-5">
        <ParamRow
          label="Category"
          icon={
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
            </svg>
          }
        >
          <PillSelect
            options={CATEGORIES}
            value={params.category}
            onChange={(v) => handleChange('category', v)}
          />
        </ParamRow>

        <ParamRow
          label="Hook Style"
          icon={
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          }
        >
          <PillSelect
            options={HOOK_STYLES}
            value={params.hookStyle}
            onChange={(v) => handleChange('hookStyle', v)}
          />
        </ParamRow>
      </div>

      {/* Tone */}
      <ParamRow
        label="Tone"
        icon={
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
          </svg>
        }
      >
        <PillSelect
          options={TONES}
          value={params.tone}
          onChange={(v) => handleChange('tone', v)}
        />
      </ParamRow>

      <div className="border-t border-white/30" />

      {/* Topic */}
      <ParamRow
        label="Topic"
        icon={
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
          </svg>
        }
      >
        <textarea
          value={params.topic}
          onChange={(e) => handleChange('topic', e.target.value)}
          placeholder="e.g., How to buy a business with seller financing"
          rows={3}
          maxLength={500}
          className="w-full glass-inner px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 resize-none focus:outline-none focus:border-ct-maroon focus:bg-white/60 transition-all"
        />
        <div className="flex justify-between items-center mt-1.5">
          <p className="text-[10px] text-ct-gray-400">
            Be specific for better scripts
          </p>
          <p className="text-[10px] text-ct-gray-400 tabular-nums">
            {params.topic.length}/500
          </p>
        </div>
      </ParamRow>
    </div>
  );
}
