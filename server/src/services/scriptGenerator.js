import config from '../config.js';
import * as mockGenerator from './mockGenerator.js';

export async function generate(params) {
  if (config.isMockMode) {
    return mockGenerator.generate(params);
  }

  // Live generation — will be implemented in Step 6
  const { generate: liveGenerate } = await import('./claudeClient.js');
  const { build } = await import('./promptBuilder.js');
  const { getSystemPrompt } = await import('../data/systemPrompt.js');

  const systemPrompt = getSystemPrompt();
  const userPrompt = build(params);
  const result = await liveGenerate(systemPrompt, userPrompt, {
    model: params.model || 'claude-sonnet-4-20250514',
    temperature: params.creativity || 0.7,
  });

  return {
    inputParameters: {
      length: params.length,
      category: params.category,
      hookStyle: params.hookStyle,
      tone: params.tone,
      topic: params.topic,
      speaker: params.personality?.speakerName || 'Codie Sanchez',
    },
    variants: result,
  };
}
