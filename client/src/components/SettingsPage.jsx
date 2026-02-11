import { useState } from 'react';

const PERSONALITY_STORAGE_KEY = 'ct-personality';
const SETTINGS_STORAGE_KEY = 'ct-settings';

const MODELS = [
  { value: 'claude-haiku-4-5-20251001', label: 'Haiku 4.5', desc: 'Fast & cheap — good for drafts' },
  { value: 'claude-sonnet-4-20250514', label: 'Sonnet 4', desc: 'Balanced quality & speed' },
  { value: 'claude-sonnet-4-5-20250929', label: 'Sonnet 4.5', desc: 'Highest quality writing' },
];

const DEFAULT_PERSONALITY = {
  speakerName: 'Codie Sanchez',
  voiceTraits: `Confident but not arrogant — speaks from experience
Direct and conversational — short sentences, active voice
Contrarian — challenges conventional wisdom with alternatives
Educational through storytelling, not lecturing
Occasionally swears for emphasis (damn, hell) but never gratuitous
Vulnerable and relatable — admits mistakes and lessons learned
Opens with a punchy, emotional hook — then introduces herself casually
Short paragraphs, lots of line breaks — reads like a text, not an essay
Casual asides mid-caption like "Hey, hi, I'm Codie" or "By the way, I'm Codie"
Ends with a clear keyword CTA: "Comment [WORD] to..."`,
  examplePhrases: `"Let me tell you something nobody talks about..."
"Here's what rich people know that you don't..."
"Look..." (when emphasizing a point)
"Here's the thing..." (transitioning to main idea)
"Real talk..." (signaling honesty)
"Let's be real."
"Let's cut to the chase:"
"Hey, hi, I'm Codie."
"By the way, I'm Codie."
"Comment [KEYWORD] for more info"`,
  avoidPhrases: `"Crushing it" / "killing it"
"Let's dive in" / "without further ado"
"Game-changer" / "mind-blowing"
"Passive income" (without qualification)
Any generic YouTuber or bro-marketing language`,
  additionalContext: `Codie runs an investment and advisory firm focused on helping regular people buy and grow small businesses. She hosts Main Street Millionaire Live — a 3-day virtual workshop on finding, financing, and doing deals.`,
  targetAudience: `Aspiring entrepreneurs (25-45)
People stuck in corporate jobs wanting financial freedom
Small business buyers and operators
Anyone interested in building wealth through business ownership`,
  exampleScripts: `If this video felt like a punch in the chest, that's a sign.

Hey, hi, I'm Codie. Let's cut to the chase: there's a 23% chance of a recession. So what should you do?

Decide you're done being the most exposed person in the system.

Come to Main Street Millionaire Live and we'll give you a 3-day mini MBA for M+A. Comment 'MSML' for more info.

---

If you can't talk about money, are you really ready for a life together? More importantly, who are you going to let control things if it doesn't work out?

Comment BIGDEAL to see the full clip.

---

Be the "lucky" one in your family who actually decided to own the business.

By the way, I'm Codie. I run an investment and advisory firm focused on helping regular people buy and grow small businesses.

Every year we host one live, 3-day virtual workshop where you learn how to find businesses, fund them, and work through real deals step-by-step.

If you've ever wanted a real path into ownership, this is it. Comment MSML to register

---

Let's be real. what number would make you feel SAFE quitting tomorrow?

Also hi I'm Codie and I run an investment and advisory firm that helps you buy and build businesses.

Every year we do one 3 day virtual workshop to help you find, finance and learn to do deals live.

Come learn what Wall Street (and your boss or competitors) hope you never learn.

Comment MSML to register`,
  ctaPreferences: `Comment [KEYWORD] to register / see more / get the link
Link in bio for the full playbook
Comment your experience below
Newsletter signup for deep dives`,
};

const DEFAULT_SETTINGS = {
  model: 'claude-sonnet-4-20250514',
  variantCount: 3,
  creativity: 0.7,
  autoSaveHistory: true,
  defaultLength: 60,
  defaultTone: 'Educational',
  includeVisualDirection: true,
  includeFirstComment: true,
  includeBRoll: true,
};

export function loadPersonality() {
  try {
    const stored = localStorage.getItem(PERSONALITY_STORAGE_KEY);
    return stored ? { ...DEFAULT_PERSONALITY, ...JSON.parse(stored) } : { ...DEFAULT_PERSONALITY };
  } catch {
    return { ...DEFAULT_PERSONALITY };
  }
}

export function loadSettings() {
  try {
    const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function SettingSection({ title, description, children }) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-display font-bold text-ct-black">{title}</h3>
        {description && (
          <p className="text-xs text-ct-gray-400 mt-0.5">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}

function ToggleSwitch({ enabled, onChange, label }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className="flex items-center justify-between w-full group"
    >
      <span className="text-sm text-ct-gray-600">{label}</span>
      <div
        className={`relative w-10 h-5 transition-colors duration-200 ${
          enabled ? 'bg-ct-maroon' : 'bg-ct-gray-300'
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white transition-transform duration-200 ${
            enabled ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </div>
    </button>
  );
}

function TextArea({ value, onChange, placeholder, rows = 4, label, hint }) {
  return (
    <div>
      {label && (
        <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider mb-1.5 block">
          {label}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full glass-inner px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 resize-none focus:outline-none focus:border-ct-maroon focus:bg-white/60 transition-all leading-relaxed"
      />
      {hint && <p className="text-[10px] text-ct-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <label className="text-[11px] font-semibold text-ct-gray-500 uppercase tracking-wider mb-1.5 block">
      {children}
    </label>
  );
}

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [settings, setSettings] = useState(() => loadSettings());
  const [personality, setPersonality] = useState(() => loadPersonality());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    localStorage.setItem(PERSONALITY_STORAGE_KEY, JSON.stringify(personality));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const updatePersonality = (key, value) => {
    setPersonality(prev => ({ ...prev, [key]: value }));
  };

  const handleResetPersonality = () => {
    setPersonality({ ...DEFAULT_PERSONALITY });
  };

  const creativityLabel = settings.creativity <= 0.3 ? 'Predictable' :
    settings.creativity <= 0.6 ? 'Balanced' :
    settings.creativity <= 0.8 ? 'Creative' : 'Wild';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-display font-bold text-ct-black">Settings</h1>
          <p className="text-sm text-ct-gray-400 mt-1">Configure your Script Factory preferences</p>
        </div>
        <button
          onClick={handleSave}
          className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
            saved
              ? 'bg-green-600 text-white'
              : 'bg-ct-maroon text-white hover:bg-ct-maroon-light'
          }`}
        >
          {saved ? 'Saved' : 'Save Changes'}
        </button>
      </div>

      {/* AI Model & Generation */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="AI Model & Generation"
          description="Control which model generates your scripts and how it behaves"
        >
          <div className="space-y-4 mt-2">
            {/* Model selector */}
            <div>
              <FieldLabel>Model</FieldLabel>
              <div className="space-y-1.5">
                {MODELS.map((m) => (
                  <button
                    key={m.value}
                    type="button"
                    onClick={() => updateSetting('model', m.value)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-all duration-200 border ${
                      settings.model === m.value
                        ? 'bg-ct-maroon text-white border-ct-maroon'
                        : 'glass-btn text-ct-gray-600 hover:border-ct-maroon/30'
                    }`}
                  >
                    <span className="text-xs font-medium">{m.label}</span>
                    <span className={`text-[10px] ${settings.model === m.value ? 'text-white/70' : 'text-ct-gray-400'}`}>
                      {m.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Variant count */}
            <div>
              <FieldLabel>Variants per generation</FieldLabel>
              <div className="flex glass-inner divide-x divide-white/30 overflow-hidden">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => updateSetting('variantCount', n)}
                    className={`flex-1 py-2 text-xs font-medium transition-all duration-200 ${
                      settings.variantCount === n
                        ? 'bg-ct-maroon text-white'
                        : 'text-ct-gray-500 hover:bg-white/40 hover:text-ct-black'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-ct-gray-400 mt-1">More variants = longer generation time & higher cost</p>
            </div>

            {/* Creativity slider */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <FieldLabel>Creativity</FieldLabel>
                <span className="text-[10px] text-ct-maroon font-medium">{creativityLabel} ({settings.creativity})</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.1"
                value={settings.creativity}
                onChange={(e) => updateSetting('creativity', parseFloat(e.target.value))}
                className="w-full h-1.5 bg-ct-gray-200 appearance-none cursor-pointer accent-ct-maroon"
              />
              <div className="flex justify-between text-[9px] text-ct-gray-400 mt-1">
                <span>Consistent</span>
                <span>Unpredictable</span>
              </div>
            </div>
          </div>
        </SettingSection>
      </div>

      {/* Personality & Voice Training */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="Personality & Voice Training"
          description="Define the speaker's voice, personality, and language patterns for script generation"
        >
          <div className="space-y-4 mt-2">
            <div>
              <FieldLabel>Speaker Name</FieldLabel>
              <input
                type="text"
                value={personality.speakerName}
                onChange={(e) => updatePersonality('speakerName', e.target.value)}
                placeholder="e.g., Codie Sanchez"
                className="w-full glass-inner px-3 py-2.5 text-sm text-ct-black placeholder-ct-gray-400 focus:outline-none focus:border-ct-maroon focus:bg-white/60 transition-all"
              />
              <p className="text-[10px] text-ct-gray-400 mt-1">The person who will be speaking on camera</p>
            </div>

            <TextArea
              label="Voice & Personality Traits"
              value={personality.voiceTraits}
              onChange={(v) => updatePersonality('voiceTraits', v)}
              placeholder="Describe the speaker's personality, tone, and communication style..."
              rows={5}
              hint="One trait per line. These shape how the AI writes dialogue."
            />

            <TextArea
              label="Target Audience"
              value={personality.targetAudience}
              onChange={(v) => updatePersonality('targetAudience', v)}
              placeholder="Who is the speaker talking to? Age, interests, pain points..."
              rows={3}
              hint="Helps the AI tailor language, examples, and references to resonate with viewers."
            />

            <TextArea
              label="Signature Phrases to Use"
              value={personality.examplePhrases}
              onChange={(v) => updatePersonality('examplePhrases', v)}
              placeholder="Phrases the speaker commonly uses..."
              rows={4}
              hint="One phrase per line. The AI will naturally incorporate these."
            />

            <TextArea
              label="Phrases to Avoid"
              value={personality.avoidPhrases}
              onChange={(v) => updatePersonality('avoidPhrases', v)}
              placeholder="Words or phrases to never use..."
              rows={4}
              hint="One phrase per line. The AI will steer clear of these."
            />

            <TextArea
              label="CTA Preferences"
              value={personality.ctaPreferences}
              onChange={(v) => updatePersonality('ctaPreferences', v)}
              placeholder="Preferred calls-to-action for the end of scripts..."
              rows={3}
              hint="The AI will rotate through these CTAs across variants."
            />

            <TextArea
              label="Example Scripts"
              value={personality.exampleScripts}
              onChange={(v) => updatePersonality('exampleScripts', v)}
              placeholder="Paste 1-3 example scripts that capture the voice you want. The AI will learn from these..."
              rows={6}
              hint="The best way to train voice. Paste real scripts that nailed the tone. Separate with ---"
            />

            <TextArea
              label="Additional Context"
              value={personality.additionalContext}
              onChange={(v) => updatePersonality('additionalContext', v)}
              placeholder="Any other context about the speaker, brand, or content style..."
              rows={3}
              hint="Background info, brand values, current campaigns, etc."
            />

            <button
              type="button"
              onClick={handleResetPersonality}
              className="text-xs text-ct-gray-400 hover:text-ct-maroon transition-colors"
            >
              Reset to Codie Sanchez defaults
            </button>
          </div>
        </SettingSection>
      </div>

      {/* API Configuration */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="API Configuration"
          description="Connect your Anthropic API key to enable live script generation"
        >
          <div className="space-y-3">
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-api03-..."
                className="w-full glass-inner px-3 py-2.5 pr-20 text-sm text-ct-black placeholder-ct-gray-400 focus:outline-none focus:border-ct-maroon focus:bg-white/60 transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-ct-gray-400 hover:text-ct-maroon transition-colors px-2 py-1"
              >
                {showApiKey ? 'Hide' : 'Show'}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 ${apiKey ? 'bg-green-500' : 'bg-ct-gray-300'}`} />
              <span className="text-xs text-ct-gray-400">
                {apiKey ? 'API key configured' : 'No API key — using mock mode'}
              </span>
            </div>
          </div>
        </SettingSection>
      </div>

      {/* Default Parameters */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="Default Parameters"
          description="Set default values for new script generations"
        >
          <div className="space-y-4">
            <div>
              <FieldLabel>Default Duration</FieldLabel>
              <div className="flex glass-inner divide-x divide-white/30 overflow-hidden">
                {[15, 30, 60, 90].map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => updateSetting('defaultLength', len)}
                    className={`flex-1 py-2 text-xs font-medium transition-all duration-200 ${
                      settings.defaultLength === len
                        ? 'bg-ct-maroon text-white'
                        : 'text-ct-gray-500 hover:bg-white/40 hover:text-ct-black'
                    }`}
                  >
                    {len}s
                  </button>
                ))}
              </div>
            </div>
            <div>
              <FieldLabel>Default Tone</FieldLabel>
              <select
                value={settings.defaultTone}
                onChange={(e) => updateSetting('defaultTone', e.target.value)}
                className="w-full glass-inner px-3 py-2 text-sm text-ct-black focus:outline-none focus:border-ct-maroon transition-all"
              >
                <option>Educational</option>
                <option>Motivational</option>
                <option>Provocative</option>
                <option>Casual</option>
              </select>
            </div>
          </div>
        </SettingSection>
      </div>

      {/* Output Preferences */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="Output Preferences"
          description="Choose what to include in generated scripts"
        >
          <div className="space-y-3">
            <ToggleSwitch
              label="Visual direction & B-roll"
              enabled={settings.includeVisualDirection}
              onChange={(v) => updateSetting('includeVisualDirection', v)}
            />
            <ToggleSwitch
              label="First comment suggestion"
              enabled={settings.includeFirstComment}
              onChange={(v) => updateSetting('includeFirstComment', v)}
            />
            <ToggleSwitch
              label="B-roll shot list"
              enabled={settings.includeBRoll}
              onChange={(v) => updateSetting('includeBRoll', v)}
            />
          </div>
        </SettingSection>
      </div>

      {/* Application */}
      <div className="glass-panel p-6 space-y-5">
        <SettingSection
          title="Application"
          description="General app preferences"
        >
          <div className="space-y-3">
            <ToggleSwitch
              label="Auto-save script history"
              enabled={settings.autoSaveHistory}
              onChange={(v) => updateSetting('autoSaveHistory', v)}
            />
          </div>
        </SettingSection>

        <div className="border-t border-white/30" />

        <div className="flex items-center justify-between text-xs text-ct-gray-400">
          <span>CT Script Factory v1.0.0</span>
          <span>Powered by Claude</span>
        </div>
      </div>
    </div>
  );
}
