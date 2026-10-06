import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import studio from "@/assets/home-studio.jpg";
import { WordReveal, useParallax } from "./Reveal";

const DealCard = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [earned, setEarned] = useState(1284330);
  useEffect(() => {
    const t = setInterval(() => setEarned((e) => e + Math.floor(40 + Math.random() * 180)), 900);
    return () => clearInterval(t);
  }, []);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -14, y: ((e.clientX - r.left) / r.width - 0.5) * 14 });
  };
  return (
    <div style={{ perspective: 1200 }} className="relative">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="lm-glass relative p-6 md:p-7 transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`, transformStyle: "preserve-3d" }}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-lm-body">Live agreement</span>
          <span className="flex items-center gap-1.5 rounded-full bg-lm-mint/10 px-2.5 py-1 text-xs font-semibold text-lm-mint">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lm-mint" /> Running
          </span>
        </div>
        <h3 className="mt-4 font-display text-3xl text-lm-ink" style={{ transform: "translateZ(40px)" }}>
          Neon Samurai <span className="italic text-lm-accent">×</span> Global Toys
        </h3>
        <p className="text-sm text-lm-body">Master toy license · EU + APAC + North America</p>

        <div className="mt-5 grid grid-cols-3 gap-3" style={{ transform: "translateZ(25px)" }}>
          {[["Royalty", "8.5%"], ["Advance", "$1.0M"], ["Term", "36 mo"]].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-lm-line bg-background/70 p-3">
              <div className="text-[11px] uppercase tracking-wider text-lm-body">{k}</div>
              <div className="text-lg font-bold text-lm-ink">{v}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-lm-accent-soft p-4" style={{ transform: "translateZ(30px)" }}>
          <div className="text-xs font-medium text-lm-body">Royalties earned · multi-currency</div>
          <div className="font-display text-4xl tabular-nums text-lm-ink">${earned.toLocaleString()}</div>
          <div className="mt-3 flex items-center justify-between text-xs text-lm-body">
            <span>Advance recoupment</span><span className="font-semibold text-lm-ink">78%</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-background">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-lm-accent to-lm-warm" />
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-lm-body">
          <span className="flex items-center gap-1.5"><Globe2 size={14} /> USD · EUR · JPY · GBP</span>
          <span className="flex items-center gap-1.5 font-mono"><ShieldCheck size={14} className="text-lm-mint" /> sha256 · 9f3a…c21e</span>
        </div>

        <div
          className="pointer-events-none absolute -right-5 -bottom-8 grid h-20 w-20 place-items-center rounded-full border border-background bg-gradient-to-br from-lm-accent via-lm-warm to-lm-mint text-center text-[9px] font-bold uppercase leading-tight text-background shadow-xl"
          style={{ transform: `translateZ(60px) rotate(${tilt.y * 2}deg)` }}
        >
          Sealed<br />& signed
        </div>
      </div>
    </div>
  );
};

const HeroDeal = () => {
  const y = useParallax(0.25);
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute inset-x-0 top-0 h-[85%] overflow-hidden">
        <img
          src={studio}
          alt="Design studio with licensed product prototypes"
          width={1600}
          height={1008}
          className="h-full w-full object-cover opacity-40"
          style={{ transform: `translateY(${y}px) scale(1.1)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-lm-canvas/60 via-lm-canvas/80 to-lm-canvas" />
      </div>

      <div className="container relative mx-auto grid items-center gap-12 px-4 md:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="lm-eyebrow"><Sparkles size={14} /> Global IP monetization</span>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] text-lm-ink md:text-7xl">
            <WordReveal text="Turn intellectual property into living, self-running deals." highlight={["living", "self-running"]} />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-lm-body lm-word" style={{ animationDelay: "700ms" }}>
            Licenseme is the operating system for global IP — license across 140+ territories, collect royalties in real time, and let AI advise every deal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lm-word" style={{ animationDelay: "850ms" }}>
            <Link to="/dashboard" className="lm-btn">Launch console <ArrowRight size={16} /></Link>
            <a href="#simulator" className="lm-btn-ghost">Simulate a deal</a>
            <Link to="/live-ips" className="lm-btn-ghost">Explore live IPs</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-8 text-sm lm-word" style={{ animationDelay: "1000ms" }}>
            {[["140+", "territories"], ["11", "industries"], ["24/7", "compliance"]].map(([a, b]) => (
              <div key={b}><div className="font-display text-3xl text-lm-ink">{a}</div><div className="text-lm-body">{b}</div></div>
            ))}
          </div>
        </div>
        <div className="lm-word" style={{ animationDelay: "400ms" }}><DealCard /></div>
      </div>
    </section>
  );
};

export default HeroDeal;
