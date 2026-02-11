# CT Script Factory - Product Requirements Document

## Executive Summary

**Product Name:** CT Script Factory  
**Version:** 1.0  
**Owner:** Dylan Weiss (AI Solutions Architect)  
**Target Users:** Contrarian Thinking Content Team  
**Primary Goal:** Automate short-form video script generation for Instagram Reels, TikTok, YouTube Shorts, and LinkedIn, reducing production time from hours to minutes while maintaining Codie Sanchez's authentic voice and CT's contrarian edge.

---

## Problem Statement

The CT content team manually scripts 20+ short-form videos weekly, requiring:
- 3-5 hours per script for ideation, writing, and revision
- Deep familiarity with Codie's voice and CT's brand positioning
- Manual tracking of trending topics and competitor content
- Platform-specific formatting for each social channel

**Current Bottleneck:** Script creation is the primary constraint preventing CT from scaling content output to match audience demand.

**Business Impact:** 
- Missed revenue opportunities (more content = more discovery = more CT Academy conversions)
- Team burnout from repetitive creative work
- Inconsistent posting cadence during high-workload periods

---

## Solution Overview

An AI-powered script generation system that:
1. Learns from Codie's existing content library (transcripts, captions, voice guidelines)
2. Allows content creators to select high-level parameters (topic, tone, platform, length)
3. Generates 3-5 script variants with hooks, body copy, CTAs, and supporting assets
4. Integrates trending topic detection from multiple intelligence sources
5. Delivers scripts via clean web interface + optional Slack bot for team adoption

---

## User Stories

### Primary Users: Content Creators/Managers

**Story 1: On-Demand Script Generation**
> As a content creator, I want to input a topic and get 3 platform-optimized script variants in under 60 seconds, so I can focus on filming instead of writing.

**Story 2: Trend-Informed Suggestions**
> As a content manager, I want the system to suggest timely topics based on trending conversations in the business/finance space, so we stay relevant without manual research.

**Story 3: Voice Consistency**
> As a team member unfamiliar with Codie's style, I want scripts that sound authentically "Codie" without needing her direct input, so we can produce content at scale.

### Secondary Users: Leadership/Strategy

**Story 4: Performance Analytics**
> As Codie, I want to see which script formats and topics are generating the most engagement, so we can double down on what works.

---

## Core Features

### Phase 1: MVP (Week 1-2) - Proof of Concept

**Goal:** Demonstrate core functionality with mock data for stakeholder presentation

#### 1.1 Script Generation Engine
- **Input Parameters:**
  - Content category (Business Acquisition, Mindset, Finance, Case Studies, + Custom)
  - Hook style (Curiosity, Bold Claim, Storytelling, Controversial)
  - Tone (Motivational, Educational, Provocative, Casual)
  - Platform (Instagram Reels, TikTok, YouTube Shorts, LinkedIn)
  - Video length (15s, 30s, 60s, 90s)
  
- **Output:** 
  - 3 script variants per generation
  - Each script includes:
    - Primary hook (first 3 seconds)
    - 2 alternative hook options
    - Body copy (platform-optimized pacing)
    - CTA (aligned with CT conversion goals)
    - Caption text (150-300 characters)
    - First comment suggestion (engagement driver)
    - B-roll shot list (5-7 visual suggestions)

- **Technical Requirements:**
  - Claude Sonnet 4.5 API integration
  - Custom prompt chain architecture (see claude.md)
  - Response time: <10 seconds for 3 script variants
  - Token budget: ~8,000 tokens per generation

#### 1.2 User Interface (Web App)
- **Design Principles:**
  - Clean, minimal, CT brand-aligned aesthetics
  - Mobile-responsive (content team works across devices)
  - Single-page workflow (no navigation complexity)

- **UI Components:**
  - Parameter selection panel (dropdowns/toggles)
  - "Generate Scripts" primary CTA button
  - Output display (tabbed view for 3 variants)
  - Copy-to-clipboard functionality for each script element
  - Regenerate button (adjust parameters, retry)

- **Tech Stack:**
  - Frontend: React + Tailwind CSS
  - Backend: Node.js/Express or Python/FastAPI
  - Hosting: Vercel or Railway (rapid deployment)

#### 1.3 Mock Data System
- **Purpose:** Demonstrate functionality without live CT content access
- **Components:**
  - 50 sample Codie-style scripts (manually curated)
  - 200 proven hooks (extracted from top performers in adjacent creator space)
  - Voice guideline rules (synthesized from public CT content)

### Phase 2: Full v1.0 (Week 3-4) - Production Release

#### 2.1 Content Training Pipeline
- **Data Sources:**
  - Instagram/TikTok transcript scraping (Codie's historical posts)
  - Podcast episode transcripts
  - Newsletter archives
  - CT Academy course scripts

- **Processing:**
  - NLP analysis to extract:
    - Hook patterns and structures
    - Signature phrases and verbal tics
    - Forbidden words/concepts (off-brand language)
    - CTA templates (CT-specific conversion language)
  - Vector embeddings for semantic search (find similar past scripts)
  - Category tagging (auto-classify content themes)

- **Storage:**
  - PostgreSQL for structured data (scripts, metadata)
  - Vector database (Pinecone or Weaviate) for semantic search
  - S3/cloud storage for raw transcripts

#### 2.2 Trending Topics Intelligence
- **Multi-Source Aggregation:**
  - Google Trends API (broad topic momentum)
  - Social listening (Apify scrapers for competitor content)
  - CT Analytics (performance data from past 90 days)
  - Manual curation layer (team can submit trending topics)

- **Intelligence Engine:**
  - Daily batch processing (runs at 6 AM ET)
  - Outputs 10-15 "suggested topics" ranked by:
    - Trend velocity (how fast it's growing)
    - CT relevance score (alignment with brand themes)
    - Content gap analysis (topics CT hasn't covered recently)
  
- **User Experience:**
  - Dashboard widget showing "Hot Topics Today"
  - One-click generation from suggested topic
  - Topic queue (save topics for later)

#### 2.3 Platform-Specific Optimization
- **Instagram Reels (Priority 1):**
  - Hook placement: First 1.5 seconds (attention grab)
  - Pacing: 3-5 sentences per 15 seconds
  - Visual cues: [B-roll], [Text overlay], [Zoom in] markers
  - Caption structure: Hook sentence + value prop + CTA + emojis
  - Hashtag strategy: 5-7 targeted + 3-5 broad reach

- **TikTok (Priority 2):**
  - Hook style: Higher energy, pattern interrupt
  - Pacing: Faster cuts, more visual variance
  - Trend integration: Suggest trending audio matches
  - Caption: Shorter (100-150 chars), heavy emoji use

- **YouTube Shorts (Priority 3):**
  - Hook: Question-based or curiosity loop
  - Pacing: Slightly slower, educational tone
  - End screen: Verbal + visual CTA to main channel
  - Caption: SEO-optimized title suggestions

- **LinkedIn (Priority 4):**
  - Hook: Professional, insight-driven
  - Tone: Educational > provocative
  - Caption: Longer-form (200-300 words), thought leadership
  - CTA: Conversation-starter, not hard sell

#### 2.4 Slack Bot Integration
- **Commands:**
  - `/ctscript [topic]` - Generate script with default settings
  - `/ctscript trending` - Show today's hot topics
  - `/ctscript custom` - Open parameter selection modal
  
- **Workflow:**
  - User invokes command in #content-production channel
  - Bot responds with ephemeral message (parameter selection)
  - User confirms → bot posts script variants to thread
  - Team reacts with 👍/👎 for feedback loop

- **Benefits:**
  - Zero context switching (team lives in Slack)
  - Faster adoption (no new platform to learn)
  - Built-in collaboration (thread discussions)

---

## Non-Functional Requirements

### Performance
- Script generation: <10 seconds (95th percentile)
- Web app load time: <2 seconds
- API uptime: 99.5% (allow for Claude API rate limits)

### Scalability
- Support 100+ generations/day (current team need: 20-30/day)
- Database: Handle 10,000+ historical scripts
- Concurrent users: 5-10 team members

### Security & Privacy
- API key management (environment variables, no hardcoding)
- User authentication (OAuth via Google Workspace)
- Content ownership: All generated scripts are CT intellectual property
- Data retention: 90-day rolling window for analytics

### Usability
- No training required (intuitive interface)
- Accessible design (WCAG 2.1 AA compliance)
- Error handling (graceful failures with user guidance)

---

## Success Metrics

### Primary KPIs (Month 1)
- **Adoption Rate:** 80% of content team uses tool weekly
- **Time Savings:** 60% reduction in script creation time (3 hours → 1 hour including revisions)
- **Output Volume:** 2x increase in published short-form content

### Secondary KPIs (Month 2-3)
- **Quality Score:** 70% of generated scripts used with minimal edits
- **Engagement Lift:** 15% improvement in avg. engagement rate on AI-scripted content
- **Team Satisfaction:** NPS score >50 from content creators

### Long-Term (Month 4-6)
- **Revenue Impact:** Measurable increase in CT Academy conversions from content
- **Competitive Positioning:** CT posts 3x more content than comparable creators
- **Tool Expansion:** Requests for additional features (video editing, thumbnail gen)

---

## Technical Architecture

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                         User Layer                          │
│  ┌──────────────┐              ┌──────────────────────┐    │
│  │  Web App UI  │              │  Slack Bot Interface │    │
│  └──────┬───────┘              └──────────┬───────────┘    │
│         │                                  │                │
└─────────┼──────────────────────────────────┼────────────────┘
          │                                  │
          └──────────────┬───────────────────┘
                         │
┌─────────────────────────▼───────────────────────────────────┐
│                   Application Layer                         │
│  ┌────────────────────────────────────────────────────┐    │
│  │         API Gateway (Express/FastAPI)              │    │
│  │  - Request routing                                 │    │
│  │  - Authentication/authorization                    │    │
│  │  - Rate limiting                                   │    │
│  └────────────┬───────────────────────────────────────┘    │
│               │                                             │
│  ┌────────────▼──────────────┐  ┌──────────────────────┐  │
│  │  Script Generator Service │  │ Trending Topics Engine│  │
│  │  - Claude API integration │  │ - Multi-source scraping│  │
│  │  - Prompt orchestration   │  │ - Trend ranking algo  │  │
│  │  - Output formatting      │  │ - Daily batch jobs    │  │
│  └────────────┬──────────────┘  └──────────┬───────────┘  │
└───────────────┼────────────────────────────┼───────────────┘
                │                            │
┌───────────────▼────────────────────────────▼───────────────┐
│                      Data Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │  PostgreSQL  │  │Vector DB     │  │  S3/Cloud Storage│ │
│  │  - Scripts   │  │(Pinecone)    │  │  - Transcripts   │ │
│  │  - Analytics │  │- Embeddings  │  │  - Raw media     │ │
│  │  - User data │  │- Semantic    │  │                  │ │
│  │              │  │  search      │  │                  │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                  External Services                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │ Claude API   │  │ Google Trends│  │  Apify Scrapers  │ │
│  │ (Anthropic)  │  │     API      │  │  (Social listen) │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow: Script Generation

1. **User Input** → Web UI or Slack command with parameters
2. **API Gateway** → Validates request, checks auth, routes to generator
3. **Script Generator:**
   - Retrieves relevant context from vector DB (similar past scripts)
   - Constructs prompt using claude.md template + user parameters
   - Calls Claude Sonnet 4.5 API (3 parallel requests for variants)
   - Parses structured output (hook, body, CTA, caption, B-roll)
4. **Post-Processing:**
   - Platform-specific formatting (hashtags, emojis, length adjustments)
   - B-roll shot list generation (keyword extraction + visual DB lookup)
   - Caption optimization (engagement triggers, readability)
5. **Storage** → Logs generation to PostgreSQL (analytics, feedback loop)
6. **Response** → Returns formatted scripts to user

### Tech Stack Details

**Frontend:**
- React 18 (functional components, hooks)
- Tailwind CSS (rapid UI development, CT brand theming)
- Zustand or Context API (state management)
- React Query (API data fetching/caching)

**Backend:**
- Option A: Node.js + Express (faster for MVP, Slack SDK native support)
- Option B: Python + FastAPI (better ML/NLP tooling for v1.0+)
- **Recommendation:** Node.js for MVP, migrate to Python if ML features expand

**Database:**
- PostgreSQL 15 (structured data, scripts, users, analytics)
- Pinecone or Weaviate (vector search for semantic similarity)
- Redis (caching, rate limiting, session management)

**Infrastructure:**
- Hosting: Vercel (frontend) + Railway or Render (backend)
- CI/CD: GitHub Actions
- Monitoring: Sentry (error tracking), LogRocket (session replay)

**AI/ML:**
- Anthropic Claude Sonnet 4.5 (primary generation)
- LangChain (prompt orchestration, fallbacks)
- OpenAI Embeddings (text-embedding-3-small for vector DB)

---

## Risk Assessment & Mitigation

### Technical Risks

**Risk 1: Claude API Rate Limits**
- **Likelihood:** Medium (high usage periods)
- **Impact:** High (blocks all generation)
- **Mitigation:** 
  - Implement request queuing system
  - Fallback to Claude Haiku for non-critical requests
  - Cache common generations (trending topic scripts)

**Risk 2: Voice Drift (Scripts Don't Sound Like Codie)**
- **Likelihood:** Medium (without continuous training)
- **Impact:** High (defeats core value proposition)
- **Mitigation:**
  - Weekly manual review of 20 random scripts by content team
  - Feedback loop updates voice guidelines
  - A/B test AI scripts vs. human-written for engagement parity

**Risk 3: Trending Topic Irrelevance**
- **Likelihood:** Low-Medium (algorithm tuning required)
- **Impact:** Medium (suggestions ignored by team)
- **Mitigation:**
  - Manual override option (team can submit topics)
  - Trend filtering by CT relevance score
  - Weekly review of suggestion quality

### Operational Risks

**Risk 4: Low Team Adoption**
- **Likelihood:** Low (strong internal sponsor needed)
- **Impact:** Critical (tool unused = project failure)
- **Mitigation:**
  - Involve content team in beta testing
  - Slack integration for zero friction
  - Showcase time savings with before/after metrics

**Risk 5: Content Quality Concerns from Leadership**
- **Likelihood:** Medium (AI skepticism)
- **Impact:** High (project cancellation)
- **Mitigation:**
  - Start with "assistant mode" (AI suggests, human finalizes)
  - Track engagement metrics (prove AI scripts perform)
  - Transparent labeling (team knows which scripts are AI-generated)

---

## Development Roadmap

### Week 1: MVP Foundation
**Deliverables:**
- Web UI mockup with parameter selection
- Basic script generation (hardcoded prompts, no DB)
- 3 variant output display
- Copy-to-clipboard functionality

**Tech Tasks:**
- React app scaffolding
- Claude API integration (basic)
- Mock data system (50 sample scripts)
- UI/UX design (Figma → code)

**Success Criteria:**
- Demo-ready for stakeholder presentation
- <10 second generation time
- Clean, professional UI

---

### Week 2: MVP Polish + Demo Prep
**Deliverables:**
- Refined UI based on internal feedback
- Enhanced prompt engineering (better voice matching)
- Caption + first comment generation
- B-roll shot list feature

**Tech Tasks:**
- Prompt iteration (test 20+ variations)
- Error handling (API failures, invalid inputs)
- Mobile responsive design
- Deployment to staging environment

**Success Criteria:**
- 80% "sounds like Codie" rating from test users
- Zero critical bugs during demo
- Hosted URL for stakeholder access

---

### Week 3-4: v1.0 Data Integration
**Deliverables:**
- CT content ingestion pipeline (transcripts, captions)
- Vector database setup (semantic search)
- Trending topics dashboard
- Platform-specific optimization (IG/TikTok/YT/LinkedIn)

**Tech Tasks:**
- PostgreSQL schema design + migration
- Pinecone integration (embeddings + search)
- Google Trends API + social scraping setup
- Platform formatting logic (4 distinct output modes)

**Success Criteria:**
- 500+ historical CT scripts indexed
- Trending topics refresh daily
- <5% variance in script quality vs. MVP

---

### Week 5 (Optional): Slack Bot + Analytics
**Deliverables:**
- Slack workspace integration
- Usage analytics dashboard (for leadership)
- Feedback loop (thumbs up/down on scripts)

**Tech Tasks:**
- Slack API setup + bot commands
- Analytics schema (track generations, edits, usage patterns)
- Simple admin dashboard (usage stats, top topics)

**Success Criteria:**
- Slack bot responds in <3 seconds
- 100% of team onboarded to Slack workflow
- Analytics dashboard live for leadership review

---

## Open Questions & Decisions Needed

1. **Voice Guidelines Access:** When can we obtain Codie's official voice/brand guidelines? (Impacts prompt quality)
2. **Content Library Scope:** Which historical content should we prioritize for training? (Podcasts vs. social vs. newsletters)
3. **Budget:** What's the monthly budget for Claude API usage? (Estimate: $200-500/month for 500-1000 generations)
4. **Stakeholder Demo:** Who needs to approve the MVP before proceeding to v1.0?
5. **Internal Champion:** Who on the content team will be the primary beta tester/advocate?
6. **Branding:** Should the tool have a playful internal name, or keep "CT Script Factory"?
7. **Future Features:** Priority ranking for Phase 2 features (video editing agent, thumbnail generator, comment mining)?

---

## Appendix

### Glossary
- **Hook:** First 1-3 seconds of video designed to stop scrolling
- **CTA:** Call-to-action (subscribe, comment, visit link)
- **B-roll:** Supporting visual footage overlaid on main content
- **Voice drift:** When AI-generated content loses brand authenticity over time
- **Trending velocity:** Rate of growth in search/social interest for a topic

### References
- Contrarian Thinking website: https://contrarianthinking.co
- Codie Sanchez Instagram: https://instagram.com/codiesanchez
- CT Academy: https://ctacademy.com

### Contact
**Project Owner:** Dylan Weiss  
**Email:** [To be provided]  
**Slack:** [To be provided]
