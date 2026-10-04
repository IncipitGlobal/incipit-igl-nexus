import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Banknote, Bot, Check, FileSignature, Fingerprint, Globe2, LineChart, Map, Repeat,
  ShieldAlert, Users, X,
} from "lucide-react";
import auto from "@/assets/home-auto.jpg";
import fashion from "@/assets/home-fashion.jpg";
import sports from "@/assets/home-sports.jpg";
import { Reveal, SectionLabel } from "./Reveal";

const Wrap: React.FC<{ id?: string; children: React.ReactNode; className?: string }> = ({ id, children, className = "" }) => (
  <section id={id} className={`py-20 md:py-28 ${className}`}><div className="container mx-auto px-4 md:px-6">{children}</div></section>
);

export const ProblemSection = () => (
  <Wrap>
    <Reveal><SectionLabel n="01">The problem</SectionLabel></Reveal>
    <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">A $300B industry still runs on PDFs, email and <em className="lm-shimmer">hope</em>.</h2></Reveal>
    <div className="mt-12 grid gap-6 md:grid-cols-2">
      <Reveal delay={150} className="lm-glass p-8">
        <div className="text-sm font-semibold uppercase tracking-widest text-lm-body">Legacy licensing</div>
        <ul className="mt-6 space-y-4">
          {["Months of redlines across email threads", "Quarterly statements nobody can audit", "Territory leakage discovered too late", "Royalties lost across currencies and agents"].map((t) => (
            <li key={t} className="flex gap-3 text-lm-body"><X className="mt-0.5 shrink-0 text-lm-warm" size={18} />{t}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={250} className="lm-glass relative overflow-hidden p-8">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lm-accent/15 blur-3xl" />
        <div className="text-sm font-semibold uppercase tracking-widest text-lm-accent">With Licenseme</div>
        <ul className="mt-6 space-y-4">
          {["Agreements co-edited live, signed in minutes", "Royalties calculated and split in real time", "Compliance checked every 6 hours, automatically", "One global ledger for every currency and party"].map((t) => (
            <li key={t} className="flex gap-3 text-lm-ink"><Check className="mt-0.5 shrink-0 text-lm-mint" size={18} />{t}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  </Wrap>
);

const ENGINES = [
  { icon: FileSignature, name: "Smart Licensing", text: "Collaborative agreement builder with live editing, field locking, comments, versions and digital signatures.", to: "/dashboard/agreement-builder" },
  { icon: Banknote, name: "RoyalFin", text: "Tiered rates, net/gross splits, guarantees, advances and recoupment — with full history and statements.", to: "/licensing-tools" },
  { icon: LineChart, name: "IP Yield Hub", text: "Discover assets in the marketplace, value them in a sandbox and forecast yield before you sign.", to: "/global-ip-registry" },
];

export const EnginesSection = () => {
  const [active, setActive] = useState(0);
  const E = ENGINES[active];
  return (
    <Wrap className="relative">
      <Reveal><SectionLabel n="02">The solution</SectionLabel></Reveal>
      <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">Three engines. One continuous flow — from handshake to <em className="text-lm-accent">yield</em>.</h2></Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-3">
          {ENGINES.map((e, i) => (
            <Reveal key={e.name} delay={i * 100}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`lm-glass flex w-full items-start gap-4 p-5 text-left transition-all ${active === i ? "border-lm-accent/60 -translate-y-0.5" : "opacity-80 hover:opacity-100"}`}
              >
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${active === i ? "bg-lm-ink text-background" : "bg-lm-accent-soft text-lm-accent"}`}><e.icon size={20} /></span>
                <span><span className="block font-semibold text-lm-ink">{e.name}</span><span className="text-sm text-lm-body">{e.text}</span></span>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200} className="lm-glass relative overflow-hidden p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-lm-accent-soft via-transparent to-lm-warm/10" />
          <div key={active} className="relative animate-fade-in">
            <E.icon size={36} className="text-lm-accent" />
            <h3 className="mt-6 font-display text-4xl text-lm-ink">{E.name}</h3>
            <p className="mt-3 max-w-md text-lm-body">{E.text}</p>
            <Link to={E.to} className="lm-btn mt-8">Open {E.name} <ArrowRight size={16} /></Link>
          </div>
          <div className="relative mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["15", "guided steps"], ["6h", "compliance heartbeat"], ["30s", "live field locks"], ["0", "blockchain fees"]].map(([a, b]) => (
              <div key={b} className="rounded-2xl border border-lm-line bg-background/70 p-4">
                <div className="font-display text-3xl text-lm-ink">{a}</div><div className="text-xs text-lm-body">{b}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Wrap>
  );
};

const RAILS = [
  { icon: Map, title: "Multi-territory syndication", text: "Carve exclusive, non-exclusive and co-branding rights region by region.", img: fashion, to: "/licensing-tools" },
  { icon: Repeat, title: "Cross-border royalty splits", text: "Net/gross, guarantees and recoupment settled across currencies automatically.", img: auto, to: "/dashboard/ip-monetization" },
  { icon: Globe2, title: "Global rights registry", text: "Buyers worldwide discover and license your catalog on demand.", img: sports, to: "/global-ip-registry" },
];

export const MonetizationSection = () => (
  <Wrap id="monetization">
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div>
        <Reveal><SectionLabel n="03">Global IP monetization</SectionLabel></Reveal>
        <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">Your IP, earning in every market — <em className="lm-shimmer">while you sleep</em>.</h2></Reveal>
      </div>
      <Reveal delay={200}><Link to="/ip-portfolio" className="lm-btn-ghost">View IP portfolio <ArrowRight size={16} /></Link></Reveal>
    </div>
    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {RAILS.map((r, i) => (
        <Reveal key={r.title} delay={i * 120}>
          <Link to={r.to} className="group lm-glass block overflow-hidden p-0">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={r.img} alt={r.title} loading="lazy" width={1200} height={912} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-lm-ink/40 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-lm-ink backdrop-blur">0{i + 1}</span>
            </div>
            <div className="p-6">
              <r.icon className="text-lm-accent" size={22} />
              <h3 className="mt-3 text-xl font-semibold text-lm-ink">{r.title}</h3>
              <p className="mt-2 text-sm text-lm-body">{r.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-lm-accent">Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  </Wrap>
);

const STEPS = [
  { t: "Onboard parties & rights", d: "Licensors, licensees and agents join with one account and switch roles in a click." },
  { t: "Shape the deal", d: "Territories, channels, exclusivity and co-branding set in a guided 15-step builder — edited together, live." },
  { t: "Seal it", d: "Every version is fingerprinted and signed. Tamper-evident, legally familiar, no crypto wallets or fees." },
  { t: "Let it run itself", d: "Milestones, sales and obligations are checked around the clock. Breaches escalate automatically." },
];

export const HowItWorks = () => {
  const [step, setStep] = useState(0);
  return (
    <Wrap>
      <Reveal><SectionLabel n="04">How it works</SectionLabel></Reveal>
      <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">An agreement that keeps working <em className="text-lm-accent">after</em> the signature.</h2></Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.t} delay={i * 100}>
            <button
              onMouseEnter={() => setStep(i)}
              onClick={() => setStep(i)}
              className={`lm-glass h-full w-full p-6 text-left transition-all duration-500 ${step === i ? "border-lm-accent/60 md:-translate-y-2" : ""}`}
            >
              <div className={`font-display text-5xl ${step === i ? "lm-shimmer" : "text-lm-line"}`}>0{i + 1}</div>
              <h3 className="mt-4 font-semibold text-lm-ink">{s.t}</h3>
              <p className="mt-2 text-sm text-lm-body">{s.d}</p>
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-lm-line/60">
                <div className={`h-full rounded-full bg-lm-accent transition-all duration-700 ${step >= i ? "w-full" : "w-0"}`} />
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </Wrap>
  );
};

export const AIDeskSection = () => (
  <Wrap>
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <Reveal><SectionLabel n="05">AI deal desk</SectionLabel></Reveal>
        <Reveal delay={100}><h2 className="lm-h2 mt-5">An AI that reads the market — and <em className="lm-shimmer">explains itself</em>.</h2></Reveal>
        <div className="mt-8 space-y-4">
          {[
            [Bot, "AI project advisor", "Choose leading language models to review deals against live industry benchmarks."],
            [LineChart, "Scenario narratives", "Stress-test royalty rates over years with a scannable brief of deltas and risks."],
            [Fingerprint, "IP knowledge search", "Ask in plain language across clauses and guidelines — get cited answers."],
          ].map(([I, t, d]: any, i) => (
            <Reveal key={t} delay={150 + i * 100} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lm-accent-soft text-lm-accent"><I size={18} /></span>
              <div><div className="font-semibold text-lm-ink">{t}</div><div className="text-sm text-lm-body">{d}</div></div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal delay={200} className="lm-glass overflow-hidden p-0">
        <div className="flex items-center gap-1.5 border-b border-lm-line px-5 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-lm-warm" /><span className="h-2.5 w-2.5 rounded-full bg-lm-accent/50" /><span className="h-2.5 w-2.5 rounded-full bg-lm-mint" />
          <span className="ml-3 text-xs text-lm-body">licenseme · advisor</span>
        </div>
        <div className="space-y-3 p-6 font-mono text-sm leading-relaxed">
          <div className="text-lm-accent">› advisor.analyze("Master toy license · EU + APAC")</div>
          <div className="text-lm-ink">Benchmark gross royalty for licensed toys: <b>7–10%</b>. Proposed 8.5% sits in the upper-middle band.</div>
          <div className="text-lm-ink">Advance recoups in <b>~19 months</b> at forecast volume.</div>
          <div className="text-lm-warm">Risk: APAC exclusivity window is long.</div>
          <div className="text-lm-mint">Confidence: high · 3 sources<span className="ml-1 inline-block h-4 w-2 animate-pulse bg-lm-ink align-middle" /></div>
        </div>
      </Reveal>
    </div>
  </Wrap>
);

export const DifferentSection = () => (
  <Wrap>
    <Reveal><SectionLabel n="06">Why it's different</SectionLabel></Reveal>
    <Reveal delay={100}><h2 className="lm-h2 mt-5 max-w-3xl">Built for how IP is actually licensed — <em className="text-lm-accent">worldwide</em>.</h2></Reveal>
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {[
        [Fingerprint, "Proof without blockchain", "Cryptographic fingerprints and signatures legal teams already accept."],
        [Users, "One account, every role", "Licensor on one deal, licensee on the next — one identity."],
        [ShieldAlert, "Breaches resolve themselves", "Minor, material and critical breaches escalate on their own."],
        [LineChart, "Simulate before you sign", "Model years of revenue under every rate change."],
      ].map(([I, t, d]: any, i) => (
        <Reveal key={t} delay={i * 100} className="lm-glass group p-6 transition-all hover:-translate-y-1 hover:border-lm-accent/60">
          <I className="text-lm-accent transition-transform group-hover:scale-110" size={26} />
          <h3 className="mt-5 font-semibold text-lm-ink">{t}</h3>
          <p className="mt-2 text-sm text-lm-body">{d}</p>
        </Reveal>
      ))}
    </div>
  </Wrap>
);
