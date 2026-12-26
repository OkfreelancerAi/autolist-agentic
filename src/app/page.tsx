"use client";

import { useState } from "react";

const agents = [
  {
    id: "market-spider",
    name: "Market Spider",
    role: "Discovery",
    status: "active",
    description:
      "Crawls Reddit, X, Product Hunt, forums & marketplace suggestions for high-frequency pain points with low supply.",
    lastRun: "2 min ago",
    findings: 47,
  },
  {
    id: "competitor-spider",
    name: "Competitor Spider",
    role: "Intelligence",
    status: "active",
    description:
      "Scrapes pricing, reviews, listing quality and conversion signals from top marketplaces.",
    lastRun: "5 min ago",
    findings: 23,
  },
  {
    id: "validator",
    name: "Validation Agent",
    role: "Quality Gate",
    status: "active",
    description:
      "Cross-checks demand signals, estimates TAM, scores listing viability and rejects low-confidence opportunities.",
    lastRun: "1 min ago",
    findings: 12,
  },
  {
    id: "offer-builder",
    name: "Micro-Offer Builder",
    role: "Productization",
    status: "idle",
    description:
      "Turns validated pain points into digital products, templates, checklists or lightweight SaaS micro-offers.",
    lastRun: "18 min ago",
    findings: 8,
  },
  {
    id: "lister",
    name: "Auto Lister",
    role: "Distribution",
    status: "active",
    description:
      "Generates optimized titles, descriptions, tags and posts to Etsy, Gumroad, Creative Market, Lemon Squeezy & more.",
    lastRun: "4 min ago",
    findings: 5,
  },
  {
    id: "evolver",
    name: "Self-Evolver",
    role: "Learning Loop",
    status: "active",
    description:
      "Tracks conversion, feedback and ranking. Promotes winners, kills losers and rewrites prompts for next cycle.",
    lastRun: "12 min ago",
    findings: 3,
  },
];

const marketplaces = [
  { name: "Gumroad", score: 94, type: "Digital" },
  { name: "Etsy", score: 91, type: "Digital + Physical" },
  { name: "Creative Market", score: 88, type: "Design Assets" },
  { name: "Lemon Squeezy", score: 86, type: "SaaS + Digital" },
  { name: "Payhip", score: 82, type: "Digital" },
  { name: "Whop", score: 79, type: "Communities + Tools" },
];

const painPoints = [
  {
    title: "Faceless YouTube short scripts for AI niches",
    demand: "High",
    competition: "Low",
    score: 92,
    marketplace: "Gumroad",
  },
  {
    title: "Notion CRM templates for solopreneurs",
    demand: "High",
    competition: "Medium",
    score: 87,
    marketplace: "Gumroad + Etsy",
  },
  {
    title: "Midjourney prompt packs — product photography",
    demand: "Very High",
    competition: "Medium",
    score: 85,
    marketplace: "Creative Market",
  },
  {
    title: "Cold outreach sequence generators (agent-ready)",
    demand: "High",
    competition: "Low",
    score: 90,
    marketplace: "Lemon Squeezy",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"overview" | "agents" | "pipeline">("overview");

  return (
    <div className="min-h-screen grid-bg">
      {/* Nav */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
              <span className="text-cyan-400 font-bold text-sm">AL</span>
            </div>
            <span className="font-semibold tracking-tight">AutoList Agentic</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              v0.1
            </span>
          </div>
          <nav className="flex gap-1 text-sm">
            {(["overview", "agents", "pipeline"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-md capitalize transition-colors ${
                  activeTab === tab
                    ? "bg-zinc-800 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero */}
        <section className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">
            Sellable AutoList
            <span className="block text-cyan-400 mt-1">Multi-Agent Marketplace Engine</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl text-balance">
            Spider subagents discover pain points → Validation gates quality → Micro-offer stacking
            turns problems into digital products → Auto-listing on the best marketplaces →
            Self-evolving loop scales winners. Built for the agentic society.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="https://github.com/OkfreelancerAi/autolist-agentic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-zinc-950 font-medium hover:bg-cyan-400 transition-colors"
            >
              View on GitHub
            </a>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 text-zinc-300 text-sm">
              $0 capital · Faceless · Execution-ready
            </span>
          </div>
        </section>

        {activeTab === "overview" && (
          <>
            {/* Stats */}
            <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              {[
                { label: "Active Spiders", value: "6" },
                { label: "Validated Offers", value: "12" },
                { label: "Live Listings", value: "5" },
                { label: "Top Marketplace Fit", value: "94%" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4"
                >
                  <div className="text-2xl font-bold text-cyan-400">{s.value}</div>
                  <div className="text-xs text-zinc-500 mt-1">{s.label}</div>
                </div>
              ))}
            </section>

            {/* Marketplaces */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold mb-4">Best Marketplaces (ranked)</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {marketplaces.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-medium">{m.name}</div>
                      <div className="text-xs text-zinc-500">{m.type}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-cyan-400 font-mono font-semibold">{m.score}</div>
                      <div className="text-[10px] text-zinc-600">fit score</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Top opportunities */}
            <section>
              <h2 className="text-lg font-semibold mb-4">Top Validated Opportunities</h2>
              <div className="space-y-3">
                {painPoints.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="text-xs text-zinc-500 mt-1">
                        Demand: {p.demand} · Competition: {p.competition} · → {p.marketplace}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-cyan-400 font-mono font-bold text-lg">{p.score}</div>
                      <button className="text-xs px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 transition-colors">
                        Queue for listing
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === "agents" && (
          <section>
            <h2 className="text-lg font-semibold mb-2">Spider Subagents + Orchestration</h2>
            <p className="text-zinc-400 text-sm mb-6 max-w-2xl">
              Each agent is specialized, stateless where possible, and reports to the Self-Evolver.
              Validation acts as the quality gate before any listing is created.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {agents.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 glow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold">{a.name}</div>
                      <div className="text-xs text-zinc-500">{a.role}</div>
                    </div>
                    <span
                      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        a.status === "active"
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-zinc-700/50 text-zinc-400 border border-zinc-600"
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 mb-4">{a.description}</p>
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>Last run: {a.lastRun}</span>
                    <span className="text-cyan-400/80">{a.findings} findings</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "pipeline" && (
          <section>
            <h2 className="text-lg font-semibold mb-2">Self-Evolving Workflow</h2>
            <p className="text-zinc-400 text-sm mb-8 max-w-2xl">
              Closed loop designed for agentic society: discover → validate → productize → list →
              measure → evolve. Winners get more budget and better prompts; losers are killed fast.
            </p>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-zinc-800" />
              {[
                {
                  step: "01",
                  title: "Pain Point Arbitrage",
                  desc: "Spiders surface high-frequency problems with weak existing supply. Score by search volume, complaint intensity and competition density.",
                },
                {
                  step: "02",
                  title: "Validation Gate",
                  desc: "Independent agent scores demand, estimates willingness-to-pay, checks for existing solutions and only lets high-confidence ideas through.",
                },
                {
                  step: "03",
                  title: "Micro-Offer Stacking",
                  desc: "Turn validated problems into digital products (templates, prompt packs, checklists, lightweight tools). Stack related micro-offers for higher AOV.",
                },
                {
                  step: "04",
                  title: "Auto-List on Best Markets",
                  desc: "Generate SEO-optimized titles, descriptions, tags and images. Push to ranked marketplaces (Gumroad, Etsy, Creative Market, Lemon Squeezy…).",
                },
                {
                  step: "05",
                  title: "Self-Evolve",
                  desc: "Track sales, rankings, reviews. Promote winners (more variants, higher price tests). Kill losers. Rewrite agent prompts and scoring weights for the next cycle.",
                },
              ].map((item, i) => (
                <div key={item.step} className="relative pl-12 pb-10 last:pb-0">
                  <div className="absolute left-0 w-8 h-8 rounded-full bg-zinc-900 border border-cyan-500/50 flex items-center justify-center text-xs font-mono text-cyan-400">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-zinc-400 text-sm max-w-xl">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500">
          <p>
            AutoList Agentic · Built for founders who want leverage without an audience ·{" "}
            <a
              href="https://github.com/OkfreelancerAi/autolist-agentic"
              className="text-cyan-400 hover:underline"
            >
              Source
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
