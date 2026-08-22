# safHER 🚨

**DON’T JUST GET THERE. GET THERE SAFER.**

safHER is a premium, safety-first navigation prototype that layers time-aware and community-powered safety intelligence over route choices. Instead of publishing permanent “danger maps”, it gives the traveler contextual **Safety Confidence** estimates that can change with time, environmental signals, and community experience.

> **Hackathon prototype:** all route, community, emergency, companion, map, and analytics values are deterministic demo data unless you connect a real provider.

## ✨ What is implemented

- 3-route comparison: Safest / Balanced / Fastest
- Time slider with dynamic safety scoring and recommendation changes
- Route intelligence cards and animated safety scores
- Safety Replay: watch a route evolve from 6 PM to 11 PM
- Anonymous reporting flow that immediately updates SafeCircle
- SafeCircle community feed
- Community forum mock experience
- Nearest Help / Safe Points
- Emergency Center with confirmation steps and explicit prototype disclaimer
- Walk With Me journey simulation and route-deviation flow
- SafeAI side-panel with contextual demo explanations
- Safety DNA preference controls
- Community analytics dashboard
- Safety blog / editorial content
- Profile and Privacy Center
- 3.2-second cinematic route-drawing splash screen
- Responsive desktop navigation and mobile-friendly layout
- Vercel-ready Next.js App Router project

## 🧱 Tech stack

- Next.js 14 + React 18
- TypeScript
- Tailwind CSS
- Lucide React icons
- Deterministic client-side demo data
- Optional Supabase / AI / map provider environment variables

## 📁 Structure

```text
safher/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── Icon.tsx
├── lib/
│   └── safety.ts
├── public/
├── supabase/
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🚀 Run locally

### Requirements

- Node.js 18.17+ (Node 20 LTS recommended)
- npm 9+

### Install

```bash
npm install
```

### Start development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production build

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel

### Option 1 — GitHub import

1. Create a new GitHub repository named `safher`.
2. Upload/push this project.
3. In Vercel, choose **Add New → Project**.
4. Import the GitHub repository.
5. Keep the detected framework as Next.js.
6. Build command: `npm run build`.
7. Output: Next.js default.
8. Deploy.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel
```

For production:

```bash
vercel --prod
```

No secret environment variables are required for the demo build.

## 🔐 Environment variables

Copy `.env.example` to `.env.local` only when integrating external services.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
AI_API_KEY=
NEXT_PUBLIC_MAP_PROVIDER=
NEXT_PUBLIC_MAP_TOKEN=
```

**Never put a private AI/API secret in `NEXT_PUBLIC_*` variables or frontend code.** Use a Next.js server route for private API calls.

## 🗄️ Supabase-ready data model

The UI is intentionally functional without a database. When you connect Supabase, use private/anonymous identifiers and row-level security.

Suggested tables:

- `users`
- `profiles`
- `routes`
- `safety_signals`
- `community_posts`
- `forum_posts`
- `forum_comments`
- `trusted_contacts`
- `companions`
- `journeys`
- `safety_scores`
- `blog_posts`

Recommended `safety_signals` fields:

```text
id
anonymous_id
signal_type
category
approx_lat
approx_lng
created_at
travel_time_bucket
context
is_verified
```

Do not expose raw reporter identity or exact report coordinates publicly.

## 🧠 Safety engine

The business logic lives in `lib/safety.ts` and is deliberately separated from the UI.

Implemented reusable functions:

```text
calculateSafetyScore()
calculateTimeAdjustedScore()
calculateLightingScore()
calculateFootTrafficScore()
analyzeCommunitySignals()       # extend here when connecting data
 generateRouteExplanation()
categorizeIncident()
getNearestHelp()
personalizeRoute()              # extend with Safety DNA weights
 generateSafetySummary()        # extend for AI/server integration
```

The scoring model is intentionally transparent and demo-friendly. It should be treated as a confidence estimate, not a guarantee of safety.

## 🎤 Hackathon demo flow

The fastest judge demo is:

1. Open safHER and let the splash animation finish.
2. Click **Demo Mode**.
3. Open **Routes**.
4. Show Safest / Balanced / Fastest.
5. Move the time slider from 9 PM toward 11 PM.
6. Show the recommendation changing to Balanced.
7. Explain the “Why did the recommendation change?” card.
8. Open SafeAI and ask the route-change question.
9. Start Walk With Me.
10. Trigger the route-deviation simulation.
11. Go to Report and submit a signal.
12. Open SafeCircle and show the new signal at the top.
13. Show Safe Points / Emergency Center.
14. Finish with Privacy Center or Safety Replay.

## ⚖️ Ethical product rules

safHER should never claim:

- “This area is dangerous.”
- “This route is 100% safe.”
- “A community report is a verified crime.”
- That the prototype can dispatch real emergency services.
- That demo companion profiles are independently verified.

Preferred language:

> “This route currently has lower safety confidence based on available signals.”

Safety Confidence is an estimate based on available community and environmental signals. It does not guarantee personal safety.

## 🗺️ Real map integration

The current prototype uses an intentionally calm illustrated map surface so it works immediately on Vercel without API keys. For production, replace the map layer with a provider such as Mapbox, Google Maps, HERE, or OpenStreetMap-based infrastructure, while keeping the safety layer provider-agnostic.

## 🤖 Real AI integration

Keep AI calls server-side. A recommended architecture is:

```text
Browser
  ↓
Next.js /api/safeai
  ↓
AI provider
  ↓
Structured explanation
  ↓
Browser
```

Never send private API keys to the browser.

## 📌 Production hardening checklist

- [ ] Add real authentication and RLS with Supabase.
- [ ] Add a real geocoding/routing provider.
- [ ] Replace simulated emergency actions with approved infrastructure only.
- [ ] Add moderation for community content.
- [ ] Add rate limits and abuse protection.
- [ ] Use coarse location for community reports.
- [ ] Add consent and location permission flows.
- [ ] Add accessibility audit / keyboard navigation.
- [ ] Add analytics only with privacy-appropriate consent.
- [ ] Add tests for scoring and route ranking.
- [ ] Add server-side AI route with schema validation.
- [ ] Add real-time subscriptions for community signals.

## 🏆 Brand

**safHER**

> Every journey has a fastest route.
>
> We help you find the route that feels safer.
>
> **DON’T JUST GET THERE. GET THERE SAFER.**
