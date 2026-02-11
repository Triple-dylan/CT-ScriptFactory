import { Tabs } from './ui/tabs.jsx';
import VariantTab from './VariantTab.jsx';

export default function ScriptOutput({ scripts }) {
  const variants = scripts?.variants || [];

  if (variants.length === 0) return null;

  const tabs = variants.map((variant, idx) => ({
    title: variant.title || `Variant ${idx + 1}`,
    value: `variant-${idx}`,
    content: (
      <div className="p-5 sm:p-6">
        <VariantTab variant={variant} />
      </div>
    ),
  }));

  return (
    <div className="glass-panel overflow-hidden">
      <div className="px-5 pt-5">
        <Tabs
          tabs={tabs}
          containerClassName="border-b border-ct-cream-dark/60 pb-0"
          activeTabClassName="glass-inner"
          tabClassName="flex-1 text-center"
          contentClassName="mt-0"
        />
      </div>

      {/* Input parameters summary */}
      {scripts.inputParameters && (
        <div className="border-t border-ct-cream-dark/60 px-5 py-3 flex flex-wrap gap-2">
          {Object.entries(scripts.inputParameters).map(([key, value]) =>
            key !== 'topic' ? (
              <span
                key={key}
                className="text-[10px] px-2.5 py-1 glass-inner text-ct-gray-500 uppercase tracking-wider"
              >
                {value}
              </span>
            ) : null
          )}
        </div>
      )}
    </div>
  );
}
