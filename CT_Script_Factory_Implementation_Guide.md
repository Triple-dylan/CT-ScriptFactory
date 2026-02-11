# CT Script Factory - Technical Implementation Guide

## Table of Contents
1. [Quick Start](#quick-start)
2. [Prompt Chain Architecture](#prompt-chain-architecture)
3. [API Integration Examples](#api-integration-examples)
4. [Sample Code (MVP)](#sample-code-mvp)
5. [Testing & Validation](#testing-validation)
6. [Deployment Guide](#deployment-guide)

---

## Quick Start

### Prerequisites
- Node.js 18+ or Python 3.10+
- Anthropic API key ([get one here](https://console.anthropic.com/))
- Basic understanding of React (frontend) and REST APIs (backend)

### Environment Setup
```bash
# Clone or create project directory
mkdir ct-script-factory
cd ct-script-factory

# Install dependencies (Node.js example)
npm init -y
npm install @anthropic-ai/sdk express cors dotenv

# Create .env file
echo "ANTHROPIC_API_KEY=your_key_here" > .env
echo "PORT=3000" >> .env
```

---

## Prompt Chain Architecture

The CT Script Factory uses a **multi-stage prompt chain** to ensure high-quality output:

### Stage 1: Context Loading (Pre-Generation)
**Purpose:** Inject CT-specific context before user request  
**Components:**
1. Load claude.md system prompt (voice guidelines, platform rules)
2. Retrieve similar scripts from vector DB (semantic search)
3. Load trending topics if relevant

### Stage 2: Parameter Validation (Request Processing)
**Purpose:** Ensure user inputs are valid and complete  
**Logic:**
```javascript
function validateParameters(userInput) {
  const required = ['platform', 'length', 'category'];
  const missing = required.filter(field => !userInput[field]);
  
  if (missing.length > 0) {
    return {
      valid: false,
      message: `Missing required fields: ${missing.join(', ')}`,
      suggestions: getDefaultsForMissing(missing)
    };
  }
  
  return { valid: true };
}
```

### Stage 3: Primary Generation (Script Creation)
**Purpose:** Generate 3 script variants using Claude API  
**Prompt Structure:**
```
SYSTEM: [Full claude.md content loaded here]

USER:
Generate 3 short-form video script variants with the following parameters:

**Platform:** Instagram Reels
**Length:** 60 seconds
**Category:** Business Acquisition
**Hook Style:** Curiosity
**Tone:** Educational

**Topic:** "How to buy a business with seller financing"

**Additional Context:**
- Similar high-performing scripts: [embeddings search results]
- Current trending topics: [Google Trends data if available]

Output must follow the exact format specified in the system prompt.
Generate 3 distinct variants that approach the topic from different angles.
```

### Stage 4: Post-Processing (Quality Enhancement)
**Purpose:** Platform-specific formatting, hashtag generation, visual markers  
**Enhancements:**
- Add platform emoji patterns (IG: 💰📈, TikTok: ✨🔥)
- Generate hashtags based on category + trending tags
- Create B-roll timestamps with visual descriptions
- Format caption with line breaks for readability

### Stage 5: Output Structuring (User Delivery)
**Purpose:** Present scripts in clean, copyable format  
**Format Options:**
- JSON (for API consumers)
- Markdown (for web UI display)
- Plain text (for Slack bot)

---

## API Integration Examples

### Example 1: Basic Script Generation (Node.js)

```javascript
import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Load system prompt from claude.md file
const systemPrompt = fs.readFileSync('./claude.md', 'utf-8');

async function generateScripts(params) {
  const userPrompt = `
Generate 3 short-form video script variants with the following parameters:

**Platform:** ${params.platform}
**Length:** ${params.length} seconds
**Category:** ${params.category}
**Hook Style:** ${params.hookStyle}
**Tone:** ${params.tone}

**Topic:** "${params.topic}"

${params.additionalContext ? `**Additional Context:**\n${params.additionalContext}` : ''}

Output must follow the exact format specified in the system prompt.
Generate 3 distinct variants that approach the topic from different angles.
`;

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 8000,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: userPrompt
      }
    ]
  });

  return message.content[0].text;
}

// Usage
const params = {
  platform: 'Instagram Reels',
  length: 60,
  category: 'Business Acquisition',
  hookStyle: 'Curiosity',
  tone: 'Educational',
  topic: 'How to buy a business with seller financing'
};

const scripts = await generateScripts(params);
console.log(scripts);
```

---

### Example 2: Parallel Variant Generation (Python)

```python
import anthropic
import asyncio
import os

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

# Load system prompt
with open('claude.md', 'r') as f:
    SYSTEM_PROMPT = f.read()

async def generate_single_variant(params, variant_number):
    """Generate one script variant"""
    
    user_prompt = f"""
Generate 1 short-form video script (Variant #{variant_number}) with these parameters:

**Platform:** {params['platform']}
**Length:** {params['length']} seconds
**Category:** {params['category']}
**Hook Style:** {params['hook_style']}
**Tone:** {params['tone']}
**Topic:** "{params['topic']}"

Make this variant distinct from the other two by:
- Using a different hook approach
- Varying the story/example used
- Adjusting the pacing or emphasis

Output in the exact format specified in system prompt.
"""
    
    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=3000,
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": user_prompt}]
    )
    
    return message.content[0].text

async def generate_all_variants(params):
    """Generate 3 variants in parallel"""
    tasks = [
        generate_single_variant(params, i+1)
        for i in range(3)
    ]
    variants = await asyncio.gather(*tasks)
    return variants

# Usage
params = {
    'platform': 'TikTok',
    'length': 30,
    'category': 'Mindset',
    'hook_style': 'Bold Claim',
    'tone': 'Provocative',
    'topic': 'Why your 9-5 is keeping you poor'
}

variants = asyncio.run(generate_all_variants(params))
for i, script in enumerate(variants, 1):
    print(f"\n{'='*60}\nVARIANT {i}\n{'='*60}\n")
    print(script)
```

---

### Example 3: Express API Endpoint (Backend)

```javascript
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = fs.readFileSync('./claude.md', 'utf-8');

// POST /api/generate-scripts
app.post('/api/generate-scripts', async (req, res) => {
  try {
    const { platform, length, category, hookStyle, tone, topic } = req.body;
    
    // Validate required fields
    if (!platform || !length || !category || !topic) {
      return res.status(400).json({
        error: 'Missing required fields',
        required: ['platform', 'length', 'category', 'topic']
      });
    }
    
    const userPrompt = `
Generate 3 short-form video script variants with the following parameters:

**Platform:** ${platform}
**Length:** ${length} seconds
**Category:** ${category}
**Hook Style:** ${hookStyle || 'Curiosity'}
**Tone:** ${tone || 'Educational'}

**Topic:** "${topic}"

Output must follow the exact format specified in the system prompt.
Generate 3 distinct variants that approach the topic from different angles.
`;
    
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8000,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userPrompt }]
    });
    
    const generatedScripts = message.content[0].text;
    
    // Log for analytics
    console.log(`Generated scripts for: ${platform} | ${category} | ${topic}`);
    
    res.json({
      success: true,
      scripts: generatedScripts,
      metadata: {
        platform,
        length,
        category,
        hookStyle,
        tone,
        generatedAt: new Date().toISOString()
      }
    });
    
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({
      error: 'Script generation failed',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`CT Script Factory API running on port ${PORT}`);
});
```

---

### Example 4: React Frontend Component

```jsx
import React, { useState } from 'react';

function ScriptGenerator() {
  const [params, setParams] = useState({
    platform: 'Instagram Reels',
    length: 60,
    category: 'Business Acquisition',
    hookStyle: 'Curiosity',
    tone: 'Educational',
    topic: ''
  });
  
  const [scripts, setScripts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const handleGenerate = async () => {
    if (!params.topic.trim()) {
      setError('Please enter a topic');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:3000/api/generate-scripts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setScripts(data.scripts);
      } else {
        setError(data.error || 'Generation failed');
      }
    } catch (err) {
      setError('Network error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">CT Script Factory</h1>
      
      {/* Parameter Selection */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2">Platform</label>
            <select 
              value={params.platform}
              onChange={(e) => setParams({...params, platform: e.target.value})}
              className="w-full border rounded px-3 py-2"
            >
              <option>Instagram Reels</option>
              <option>TikTok</option>
              <option>YouTube Shorts</option>
              <option>LinkedIn</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Length</label>
            <select 
              value={params.length}
              onChange={(e) => setParams({...params, length: parseInt(e.target.value)})}
              className="w-full border rounded px-3 py-2"
            >
              <option value={15}>15 seconds</option>
              <option value={30}>30 seconds</option>
              <option value={60}>60 seconds</option>
              <option value={90}>90 seconds</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select 
              value={params.category}
              onChange={(e) => setParams({...params, category: e.target.value})}
              className="w-full border rounded px-3 py-2"
            >
              <option>Business Acquisition</option>
              <option>Mindset</option>
              <option>Finance</option>
              <option>Case Studies</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Hook Style</label>
            <select 
              value={params.hookStyle}
              onChange={(e) => setParams({...params, hookStyle: e.target.value})}
              className="w-full border rounded px-3 py-2"
            >
              <option>Curiosity</option>
              <option>Bold Claim</option>
              <option>Storytelling</option>
              <option>Controversial</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Tone</label>
            <select 
              value={params.tone}
              onChange={(e) => setParams({...params, tone: e.target.value})}
              className="w-full border rounded px-3 py-2"
            >
              <option>Educational</option>
              <option>Motivational</option>
              <option>Provocative</option>
              <option>Casual</option>
            </select>
          </div>
        </div>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Topic</label>
          <input 
            type="text"
            value={params.topic}
            onChange={(e) => setParams({...params, topic: e.target.value})}
            placeholder="e.g., How to buy a business with seller financing"
            className="w-full border rounded px-3 py-2"
          />
        </div>
        
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-black text-white rounded py-3 font-semibold hover:bg-gray-800 disabled:bg-gray-400"
        >
          {loading ? 'Generating Scripts...' : 'Generate Scripts'}
        </button>
        
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-red-700">
            {error}
          </div>
        )}
      </div>
      
      {/* Script Output */}
      {scripts && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Generated Scripts</h2>
          <pre className="whitespace-pre-wrap text-sm bg-gray-50 p-4 rounded overflow-auto max-h-96">
            {scripts}
          </pre>
          <button
            onClick={() => navigator.clipboard.writeText(scripts)}
            className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Copy All Scripts
          </button>
        </div>
      )}
    </div>
  );
}

export default ScriptGenerator;
```

---

## Sample Code (MVP)

### Complete MVP Stack (Single File Demo)

```javascript
// server.js - Complete working MVP in one file
import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
app.use(cors());
app.use(express.json());

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Simplified system prompt (excerpt - use full claude.md in production)
const SYSTEM_PROMPT = `
You are the CT Script Factory AI for Contrarian Thinking / Codie Sanchez.

Generate short-form video scripts that sound authentically like Codie:
- Direct, bold, no corporate jargon
- Contrarian takes on business/finance
- Educational + empowering tone
- Short sentences, active voice

Output format:
## Variant [1/2/3]: [Title]

### Script
[Hook - 0:00-0:03]
[Main content with timestamps]
[CTA - final seconds]

### Caption
[Hook sentence + value prop + CTA + hashtags]

### B-Roll
[Visual suggestions with timestamps]
`;

app.post('/generate', async (req, res) => {
  const { platform, length, category, topic } = req.body;
  
  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 6000,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Generate 3 ${platform} scripts (${length}s each) about: "${topic}". Category: ${category}.`
      }]
    });
    
    res.json({ scripts: message.content[0].text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

### Run MVP:
```bash
# Install
npm install express cors @anthropic-ai/sdk

# Set API key
export ANTHROPIC_API_KEY=your_key_here

# Run
node server.js

# Test
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "Instagram Reels",
    "length": 60,
    "category": "Business Acquisition",
    "topic": "Buying a laundromat with seller financing"
  }'
```

---

## Testing & Validation

### Unit Tests (Jest Example)

```javascript
// __tests__/scriptGenerator.test.js
import { generateScripts } from '../src/scriptGenerator';

describe('CT Script Factory', () => {
  test('generates 3 script variants', async () => {
    const params = {
      platform: 'Instagram Reels',
      length: 60,
      category: 'Business Acquisition',
      topic: 'Test topic'
    };
    
    const result = await generateScripts(params);
    
    // Check output contains 3 variants
    expect(result).toContain('Variant 1');
    expect(result).toContain('Variant 2');
    expect(result).toContain('Variant 3');
  });
  
  test('respects length constraints', async () => {
    const params = {
      platform: 'TikTok',
      length: 15,
      category: 'Mindset',
      topic: 'Quick mindset shift'
    };
    
    const result = await generateScripts(params);
    
    // Check timestamps don't exceed 15 seconds
    const timestamps = result.match(/\d+:\d+/g);
    timestamps.forEach(ts => {
      const seconds = parseInt(ts.split(':')[1]);
      expect(seconds).toBeLessThanOrEqual(15);
    });
  });
});
```

### Voice Quality Tests

```javascript
// __tests__/voiceQuality.test.js

const PROHIBITED_PHRASES = [
  'crushing it',
  'killing it',
  "let's dive in",
  'without further ado',
  'mind-blowing',
  'game-changer'
];

const SIGNATURE_PATTERNS = [
  /Let me tell you/i,
  /Here's what .* know that you don't/i,
  /I bought .* for \$[\d,]+/i,
  /boring business/i
];

function assessVoiceQuality(script) {
  let score = 100;
  
  // Deduct for prohibited phrases
  PROHIBITED_PHRASES.forEach(phrase => {
    if (script.toLowerCase().includes(phrase)) {
      score -= 20;
    }
  });
  
  // Award for signature patterns
  let signatureFound = false;
  SIGNATURE_PATTERNS.forEach(pattern => {
    if (pattern.test(script)) {
      signatureFound = true;
    }
  });
  
  if (signatureFound) score += 10;
  
  // Check sentence length (Codie uses short sentences)
  const sentences = script.split(/[.!?]+/);
  const avgLength = sentences.reduce((sum, s) => sum + s.split(' ').length, 0) / sentences.length;
  
  if (avgLength > 20) score -= 15; // Too long
  if (avgLength < 8) score -= 10;  // Too choppy
  
  return { score, passed: score >= 70 };
}

test('scripts maintain Codie voice quality', async () => {
  const result = await generateScripts({ /* params */ });
  const quality = assessVoiceQuality(result);
  
  expect(quality.passed).toBe(true);
  expect(quality.score).toBeGreaterThanOrEqual(70);
});
```

---

## Deployment Guide

### Option 1: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**
```bash
# Build React app
npm run build

# Deploy to Vercel
npx vercel --prod

# Set environment variables in Vercel dashboard
# - Add VITE_API_URL pointing to Railway backend
```

**Backend (Railway):**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and init
railway login
railway init

# Set environment variable
railway variables set ANTHROPIC_API_KEY=your_key

# Deploy
railway up

# Get URL: railway domain
```

### Option 2: All-in-One (Render)

```yaml
# render.yaml
services:
  - type: web
    name: ct-script-factory
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: ANTHROPIC_API_KEY
        sync: false
      - key: NODE_ENV
        value: production
```

### Option 3: Docker (Self-Hosted)

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

```bash
# Build and run
docker build -t ct-script-factory .
docker run -p 3000:3000 -e ANTHROPIC_API_KEY=your_key ct-script-factory
```

---

## Performance Optimization

### Caching Strategy

```javascript
import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 3600 }); // 1 hour cache

app.post('/generate', async (req, res) => {
  const cacheKey = JSON.stringify(req.body);
  
  // Check cache first
  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json({ scripts: cached, cached: true });
  }
  
  // Generate if not cached
  const scripts = await generateScripts(req.body);
  
  // Store in cache
  cache.set(cacheKey, scripts);
  
  res.json({ scripts, cached: false });
});
```

### Rate Limiting

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // 20 requests per window
  message: 'Too many script generations. Try again in 15 minutes.'
});

app.use('/generate', limiter);
```

---

## Monitoring & Analytics

### Basic Logging

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

app.post('/generate', async (req, res) => {
  const startTime = Date.now();
  
  try {
    const scripts = await generateScripts(req.body);
    
    logger.info('Generation successful', {
      platform: req.body.platform,
      category: req.body.category,
      duration: Date.now() - startTime
    });
    
    res.json({ scripts });
  } catch (error) {
    logger.error('Generation failed', {
      error: error.message,
      params: req.body
    });
    
    res.status(500).json({ error: error.message });
  }
});
```

---

## Next Steps

1. **Week 1 MVP:**
   - Deploy basic Express server + React frontend
   - Integrate Claude API with simplified system prompt
   - Test with mock CT data

2. **Week 2 Refinement:**
   - Load full claude.md system prompt
   - Add platform-specific formatting
   - Implement B-roll generation logic

3. **Week 3-4 v1.0:**
   - Build PostgreSQL database for script storage
   - Add vector search (Pinecone) for semantic similarity
   - Implement trending topics engine
   - Launch Slack bot integration

4. **Post-Launch:**
   - Monitor usage analytics
   - Collect team feedback
   - Iterate on voice quality
   - Plan Phase 2 features (video editing, thumbnail gen)

---

For questions or issues, refer to:
- [Anthropic API Docs](https://docs.anthropic.com/)
- [Claude Prompt Engineering Guide](https://docs.anthropic.com/claude/docs/prompt-engineering)
- CT Script Factory PRD (see `CT_Script_Factory_PRD.md`)
