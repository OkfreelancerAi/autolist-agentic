import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoList Agentic — Sellable Multi-Agent Marketplace Engine",
  description:
    "Spider subagents · Pain-point arbitrage · Micro-offer stacking · Self-evolving workflows for the agentic society.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-zinc-950 text-zinc-100 font-sans">
        {children}
      </body>
    </html>
  );
}
