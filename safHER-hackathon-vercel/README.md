# safHER 🛡️

## Don't Just Get There. Get There Safer.

safHER is a premium, time-aware, community-powered safety navigation prototype.

### Core hackathon demo

1. Open the app.
2. Compare Safest / Balanced / Fastest routes.
3. Move the Safety Replay slider from 9 PM to 11 PM.
4. Watch safety confidence change.
5. Show route intelligence.
6. Submit an anonymous community signal.
7. Open SafeAI and ask why the recommendation changed.

### Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Vercel-ready

### Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Production build

```bash
npm run build
npm start
```

### Environment variables

Copy `.env.example` to `.env.local`.

External services are optional in this demo. The core experience uses deterministic demo data.

### GitHub

```bash
git init
git add .
git commit -m "Initial safHER app"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

### Vercel

Import the GitHub repository into Vercel. Vercel automatically detects Next.js.

### Ethical design

safHER does not label places as permanently dangerous. It communicates contextual Safety Confidence based on available signals.

Community reports are treated as signals, not automatically as verified crimes.

Emergency and companion flows are prototype simulations unless connected to verified infrastructure.

### Disclaimer

Safety Confidence is an estimate and does not guarantee personal safety.
