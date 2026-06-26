# NexusAI — AI Data Automation Platform

## Frontend Battle Hackathon — Phase 1 Submission

### Stack
- **React 18** (Create React App)
- **Custom CSS** with CSS Variables (no utility framework, no banned libraries)
- **Vanilla JS / React hooks** for all interactions

### Setup & Run

```bash
npm install
npm start        # Dev server → http://localhost:3000
npm run build    # Production build
```

### Feature Implementation

#### Feature 1 — Matrix-Driven Pricing & Currency Switcher
- `PRICING_MATRIX` config object stores `baseUSD`, `tariff` multipliers per currency, and a flat `0.20` annual discount.
- `calcPrice(baseUSD, currency, billing)` computes the final price dynamically.
- **Currency/billing changes mutate only the `<span>` text nodes via refs — zero parent re-render.**
- Verified isolation: toggling billing or currency does NOT trigger any React state update.

#### Feature 2 — Bento-to-Accordion with Context Transfer
- Desktop (>900px): 4-column Bento Grid layout.
- Mobile (≤900px): Touch-optimized Accordion using CSS `grid-template-rows: 0fr → 1fr` transition.
- **Context transfer**: `ResizeObserver`/`matchMedia` listener captures the active bento index and opens the corresponding accordion item on breakpoint cross.
- **Zero banned libraries** — no Framer Motion, Radix, Shadcn, HeadlessUI.

#### Motion Constraints
- Micro-interactions: `175ms ease-out`
- Layout reflows: `350ms ease-in-out`
- Entry animation: `400ms` total (within 500ms TTI cap)
- All transitions use native CSS — no runtime CSS-in-JS.

### Assets Used
- All 14 SVGs from the asset pack
- Color palette: Arctic Powder, Forsythia, Nocturnal Expedition, Mystic Mint, Deep Saffron, Oceanic Noir
- Fonts: JetBrains Mono (headings/code/labels), Inter (body/UI)

### Deployment
Deploy to Vercel:
```bash
vercel --prod
```
