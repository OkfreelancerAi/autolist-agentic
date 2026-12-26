# AutoList Agentic

**Sellable multi-agent marketplace listing engine** for the agentic society.

Spider subagents discover overlooked pain points → Validation gates quality → Micro-offer stacking turns problems into digital products → Auto-listing on the highest-converting marketplaces → Self-evolving loop scales winners and kills losers.

> $0 capital · No audience required · Faceless · Execution-ready

## Live Demo

Deployed on Vercel (linked to this repo).

## Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Market Spider  │────▶│  Validation Gate │────▶│ Micro-Offer     │
│  Competitor Sp. │     │  (quality score) │     │ Builder         │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                                                          ▼
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Self-Evolver   │◀────│  Performance     │◀────│  Auto Lister    │
│  (prompt/weight │     │  Tracker         │     │  (Gumroad, Etsy,│
│   rewrite)      │     │                  │     │   CM, LS…)      │
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

### Agents

| Agent              | Role              | Responsibility                                      |
|--------------------|-------------------|-----------------------------------------------------|
| Market Spider      | Discovery         | Crawl Reddit, X, forums, marketplace suggestions    |
| Competitor Spider  | Intelligence      | Pricing, reviews, conversion signals                |
| Validation Agent   | Quality Gate      | Demand score, TAM estimate, reject low confidence   |
| Micro-Offer Builder| Productization    | Templates, prompt packs, checklists, micro-tools    |
| Auto Lister        | Distribution      | SEO titles, descriptions, tags → marketplaces       |
| Self-Evolver       | Learning Loop     | Promote winners, kill losers, rewrite prompts       |

### Ranked Marketplaces (default)

1. Gumroad
2. Etsy
3. Creative Market
4. Lemon Squeezy
5. Payhip
6. Whop

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Ready for agent backends (OpenAI / Anthropic / local models)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

This repository is linked to Vercel. Every push to `main` triggers a production deployment.

## Roadmap

- [ ] Real spider implementations (Playwright / API connectors)
- [ ] Persistent store for opportunities & listings
- [ ] Agent orchestration with LangGraph / CrewAI / custom
- [ ] Marketplace API integrations (Gumroad, Lemon Squeezy)
- [ ] Feedback loop metrics dashboard
- [ ] Prompt versioning & A/B for Self-Evolver

## License

MIT
