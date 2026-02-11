import ScriptSection from './ScriptSection.jsx';
import CopyButton from './CopyButton.jsx';

function formatAllContent(variant) {
  const parts = [];
  if (variant.script) parts.push(`SCRIPT:\n${variant.script}`);
  if (variant.visualDirection) parts.push(`VISUAL DIRECTION:\n${variant.visualDirection}`);
  if (variant.caption) parts.push(`CAPTION:\n${variant.caption}`);
  if (variant.firstComment) parts.push(`FIRST COMMENT:\n${variant.firstComment}`);
  if (variant.alternativeHooks?.length) {
    parts.push(`ALTERNATIVE HOOKS:\n${variant.alternativeHooks.join('\n')}`);
  }
  if (variant.bRoll?.length) {
    parts.push(`B-ROLL:\n${variant.bRoll.join('\n')}`);
  }
  return parts.join('\n\n---\n\n');
}

export default function VariantTab({ variant }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-display font-bold text-ct-black tracking-tight">
          {variant.title}
        </h3>
        <CopyButton text={formatAllContent(variant)} />
      </div>
      <ScriptSection title="Script (Voiceover)" content={variant.script} defaultOpen={true} />
      <ScriptSection title="Visual Direction" content={variant.visualDirection} />
      <ScriptSection title="Caption" content={variant.caption} />
      <ScriptSection title="First Comment" content={variant.firstComment} />
      <ScriptSection title="Alternative Hooks" content={variant.alternativeHooks} />
      <ScriptSection title="B-Roll Suggestions" content={variant.bRoll} />
    </div>
  );
}
