import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Reveal, SectionLabel } from "./Reveal";

const VERTICALS = [
  { n: "Brands", deal: "Global brand extension & co-branding", model: "Min. guarantee + 7% gross", rule: "Territory leakage & counterfeit alerts", rate: 7 },
  { n: "Creators", deal: "Likeness, merch & digital drops", model: "15% net, instant splits", rule: "Approval of every product use", rate: 15 },
  { n: "Entertainment", deal: "Franchise character licensing", model: "Advance + 9% gross, tiered", rule: "Exclusivity windows enforced", rate: 9 },
  { n: "Media", deal: "Syndication & catalog distribution", model: "Volume-tiered micro-royalties", rule: "Territorial lockouts monitored", rate: 6 },
  { n: "Sports Teams", deal: "Merchandising, NIL & sponsors", model: "12% gross + season bonus", rule: "Sales compliance every 6h", rate: 12 },
  { n: "Toys", deal: "Master toy license & production runs", model: "$1M advance, 8% recoup", rule: "Factory & quality audit trail", rate: 8 },
  { n: "Automotive", deal: "Livery, design patents & in-car IP", model: "Milestone + 4% tiered", rule: "Cross-border patent milestones", rate: 4 },
  { n: "Publishing", deal: "Translation, audio & reprint rights", model: "10% net, auto statements", rule: "Edition & language scope", rate: 10 },
  { n: "Tourism", deal: "Branded experiences & destinations", model: "Revenue share per venue", rule: "Venue rights per territory", rate: 11 },
  { n: "Law Firms", deal: "Clause governance for clients", model: "Portfolio-wide audit fees", rule: "Tamper-proof signed records", rate: 5 },
  { n: "Businesses", deal: "Software, patents & B2B licensing", model: "Seat-based + 6% usage", rule: "Breach detection & escalation", rate: 6 },
];

const fmt = (v: number) => v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1000)}k`;

const IndustrySimulator = () => {
  const [sel, setSel] = useState(5);
  const [sales, setSales] = useState(2_000_000);
  const [share, setShare] = useState(80);
  const v = VERTICALS[sel];
  const total = sales * (v.rate / 100);
  const lic = total * (share / 100);

  return (
    <section id="simulator" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal><SectionLabel n="07">Industries & simulator</SectionLabel></Reveal>
        <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">Eleven industries. One shared language for <em className="lm-shimmer">IP</em>.</h2></Reveal>

        <Reveal delay={150} className="mt-10 flex flex-wrap gap-2">
          {VERTICALS.map((x, i) => (
            <button
              key={x.n}
              onClick={() => setSel(i)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${sel === i ? "border-lm-ink bg-lm-ink text-background" : "border-lm-line bg-background/70 text-lm-body hover:border-lm-accent hover:text-lm-ink"}`}
            >
              {x.n}
            </button>
          ))}
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal delay={200} className="lm-glass p-8">
            <div key={sel} className="animate-fade-in">
              <div className="text-xs font-semibold uppercase tracking-widest text-lm-accent">{v.n}</div>
              <h3 className="mt-3 font-display text-3xl text-lm-ink">{v.deal}</h3>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="text-lm-body">Model</dt><dd className="font-semibold text-lm-ink">{v.model}</dd></div>
                <div><dt className="text-lm-body">Enforced rule</dt><dd className="font-semibold text-lm-ink">{v.rule}</dd></div>
                <div><dt className="text-lm-body">Typical rate</dt><dd className="font-display text-5xl text-lm-ink">{v.rate}%</dd></div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={300} className="lm-glass p-8">
            <h3 className="text-lg font-semibold text-lm-ink">Simulate a {v.n.toLowerCase()} deal</h3>
            <p className="text-sm text-lm-body">Pick an industry, then move the sliders.</p>

            <div className="mt-6 space-y-6">
              <div>
                <div className="mb-3 flex justify-between text-sm"><span className="text-lm-body">Projected annual sales</span><span className="font-semibold text-lm-ink">{fmt(sales)}</span></div>
                <Slider min={100_000} max={20_000_000} step={100_000} value={[sales]} onValueChange={([x]) => setSales(x)} />
              </div>
              <div>
                <div className="mb-3 flex justify-between text-sm"><span className="text-lm-body">Licensor share</span><span className="font-semibold text-lm-ink">{share}%</span></div>
                <Slider min={40} max={100} step={1} value={[share]} onValueChange={([x]) => setShare(x)} />
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-lm-accent-soft p-6">
              <div className="text-sm text-lm-body">Annual royalties at {v.rate}%</div>
              <div className="font-display text-5xl tabular-nums text-lm-ink">{fmt(total)}</div>
              <div className="mt-5 space-y-3 text-sm">
                <div>
                  <div className="flex justify-between"><span className="text-lm-body">Licensor</span><span className="font-semibold text-lm-ink">{fmt(lic)}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-background"><div className="h-full rounded-full bg-lm-accent transition-all duration-500" style={{ width: `${share}%` }} /></div>
                </div>
                <div>
                  <div className="flex justify-between"><span className="text-lm-body">Partners & agents</span><span className="font-semibold text-lm-ink">{fmt(total - lic)}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-background"><div className="h-full rounded-full bg-lm-warm transition-all duration-500" style={{ width: `${100 - share}%` }} /></div>
                </div>
              </div>
            </div>
            <Link to="/dashboard/agreement-builder" className="lm-btn mt-6">Build this agreement <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default IndustrySimulator;
