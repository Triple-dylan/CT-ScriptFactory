import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const mockData = JSON.parse(
  readFileSync(join(__dirname, '../data/mockScripts.json'), 'utf-8')
);

function findBestMatch(params) {
  // Try category match
  const match = mockData.find((m) => m.category === params.category);
  if (match) return match;

  // Fallback to first entry
  return mockData[0];
}

export async function generate(params) {
  // Simulate API latency
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const match = findBestMatch(params);

  return {
    inputParameters: {
      length: params.length,
      category: params.category,
      hookStyle: params.hookStyle,
      tone: params.tone,
      topic: params.topic,
    },
    variants: match.variants,
  };
}
