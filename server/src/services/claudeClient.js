import Anthropic from '@anthropic-ai/sdk';
import config from '../config.js';

const client = new Anthropic({ apiKey: config.anthropicApiKey });

export async function generate(systemPrompt, userPrompt, options = {}) {
  const {
    model = 'claude-sonnet-4-20250514',
    temperature = 0.7,
  } = options;

  const message = await client.messages.create({
    model,
    max_tokens: 8000,
    temperature,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const rawText = message.content[0].text;

  // Try to parse as JSON
  try {
    const parsed = JSON.parse(rawText);
    return parsed.variants;
  } catch {
    // Try extracting JSON from potential markdown code fences
    const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[1].trim());
      return parsed.variants;
    }
    // If we still can't parse, throw with context
    throw new Error('Failed to parse Claude response as JSON');
  }
}
