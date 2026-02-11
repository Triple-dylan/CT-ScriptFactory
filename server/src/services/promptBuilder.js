export function build(params) {
  const { length, category, hookStyle, tone, topic, personality, variantCount = 3 } = params;

  let personalityBlock = '';
  if (personality) {
    const parts = [];
    if (personality.speakerName) {
      parts.push(`**Speaker:** ${personality.speakerName}`);
    }
    if (personality.voiceTraits) {
      parts.push(`**Voice & Personality Traits:**\n${personality.voiceTraits}`);
    }
    if (personality.targetAudience) {
      parts.push(`**Target Audience:**\n${personality.targetAudience}`);
    }
    if (personality.examplePhrases) {
      parts.push(`**Signature Phrases to Use:**\n${personality.examplePhrases}`);
    }
    if (personality.avoidPhrases) {
      parts.push(`**Phrases to AVOID:**\n${personality.avoidPhrases}`);
    }
    if (personality.ctaPreferences) {
      parts.push(`**Preferred CTAs (rotate across variants):**\n${personality.ctaPreferences}`);
    }
    if (personality.additionalContext) {
      parts.push(`**Additional Context:**\n${personality.additionalContext}`);
    }
    if (parts.length > 0) {
      personalityBlock = `\n\nSPEAKER PERSONALITY & VOICE OVERRIDES:\n${parts.join('\n\n')}\n`;
    }
  }

  let exampleBlock = '';
  if (personality?.exampleScripts?.trim()) {
    exampleBlock = `\n\nEXAMPLE SCRIPTS (study the voice, tone, pacing, and style — then match it):\n---\n${personality.exampleScripts.trim()}\n---\n`;
  }

  const speakerName = personality?.speakerName || 'Codie Sanchez';

  return `Generate ${variantCount} short-form video script variant${variantCount === 1 ? '' : 's'} with the following parameters:

**Format:** Short-form video (Reels / TikTok / Shorts / LinkedIn — cross-platform)
**Length:** ${length} seconds
**Category:** ${category}
**Hook Style:** ${hookStyle}
**Tone:** ${tone}

**Topic:** "${topic}"
${personalityBlock}${exampleBlock}
FORMAT: These scripts are for ${speakerName} speaking DIRECTLY TO CAMERA. The speaker is talking to the viewer face-to-face. Write the script as the exact words ${speakerName} will say out loud while looking into the camera. This is NOT a voiceover, NOT narration, NOT third-person — it is first-person, direct-address, on-camera delivery.

CRITICAL: Return your response as valid JSON matching this exact structure. Do NOT include any text outside the JSON. Do NOT wrap in markdown code fences.

{
  "variants": [
    {
      "title": "Short descriptive title for this variant",
      "script": "Full script with timestamps like [0:00-0:03] HOOK\\n...",
      "visualDirection": "Camera angles, B-roll cutaway moments, text overlays, and when to cut back to speaker on camera",
      "caption": "Caption with hashtags optimized for short-form video platforms",
      "firstComment": "Engagement-driving first comment",
      "alternativeHooks": ["Hook option 1", "Hook option 2", "Hook option 3"],
      "bRoll": ["B-roll suggestion 1", "B-roll suggestion 2", "B-roll suggestion 3", "B-roll suggestion 4", "B-roll suggestion 5"]
    }
  ]
}

Requirements:
- Generate exactly ${variantCount} variant${variantCount === 1 ? '' : 's'}, each approaching the topic from a different angle
- Each variant MUST have a distinct hook style and unique perspective
- Scripts must be timed to fit within ${length} seconds
- Scripts are written as DIRECT-TO-CAMERA dialogue — the exact words the speaker says while filming
- Visual direction should note when the speaker is on camera vs. when to cut to B-roll
- Follow all voice guidelines and quality standards from the system prompt
- Ensure hooks land in the first 1-2 seconds (short-form video best practice)
- Scripts should work across all short-form platforms (Reels, TikTok, Shorts, LinkedIn)`;
}
