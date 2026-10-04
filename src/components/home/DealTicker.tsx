import React from "react";
import { Link } from "react-router-dom";

const ITEMS = [
  { label: "Co-Creation", text: "Automotive Heritage Museum Collection", to: "/co-creation/1" },
  { label: "Automotive", text: "Tokyo studio ⇄ Detroit mobility · livery license signed", to: "/live-ips" },
  { label: "Toys", text: "Master toy license · $1M advance · APAC", to: "/live-ips" },
  { label: "Co-Creation", text: "Digital Art Competition · open call", to: "/co-creation/2" },
  { label: "Sports NIL", text: "Season merch deal · 12% gross + bonus", to: "/live-ips" },
  { label: "Publishing", text: "Translation rights · 9 languages", to: "/live-ips" },
  { label: "Co-Creation", text: "Wellness Product Development Tender", to: "/co-creation/3" },
  { label: "Creators", text: "Milan atelier × Seoul digital drop", to: "/live-ips" },
  { label: "Theme parks", text: "Branded destination · revenue share per venue", to: "/live-ips" },
];

const DealTicker = () => (
  <div className="relative border-y border-lm-line/70 bg-background/50 py-3 backdrop-blur-xl">
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="lm-marquee flex shrink-0 gap-10 whitespace-nowrap pr-10">
        {[...ITEMS, ...ITEMS].map((it, i) => (
          <Link key={i} to={it.to} className="flex items-center gap-3 text-sm text-lm-body transition-colors hover:text-lm-ink">
            <span className="rounded-full bg-lm-accent-soft px-2.5 py-0.5 text-xs font-semibold text-lm-accent">{it.label}</span>
            {it.text}
            <span className="text-lm-line">◆</span>
          </Link>
        ))}
      </div>
    </div>
  </div>
);

export default DealTicker;
