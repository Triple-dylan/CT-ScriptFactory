import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

const paths = [
  resolve(__dirname, '../../claude.md'), // server/claude.md (deployed)
  resolve(__dirname, '../../../claude.md'), // project root (local dev)
];

let systemPrompt;

try {
  const path = paths.find((p) => existsSync(p));
  systemPrompt = path ? readFileSync(path, 'utf-8') : null;
} catch {
  systemPrompt = null;
}

if (!systemPrompt) {
  // Fallback minimal prompt if claude.md not found
  systemPrompt = `You are the CT Script Factory AI for Contrarian Thinking / Codie Sanchez.

Generate short-form video scripts that sound authentically like Codie:
- Direct, bold, no corporate jargon
- Contrarian takes on business/finance
- Educational + empowering tone
- Short sentences, active voice
- Never use: "crushing it", "killing it", "let's dive in", "game-changer", "mind-blowing"
- Signature patterns: "Here's what rich people know...", "Let me tell you something nobody talks about..."`;
}

export function getSystemPrompt() {
  return systemPrompt;
}
