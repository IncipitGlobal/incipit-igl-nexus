import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, BadgeCheck, Bookmark, FileDown, ArrowUpRight, LayoutGrid, List, Globe2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RequestPartnershipModal from "@/components/RequestPartnershipModal";
import { toast } from "@/hooks/use-toast";

// Sample listings — replace with live registry data
const ipsData = [
  { id: "ip-001", name: "Tech Innovations Corp", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", category: "Business IP", isVerified: true, location: "San Francisco, USA", region: "North America", type: "Business", subCategory: "Tech", marketValue: "$1.2M", royalty: "5–8%", rights: "Software · Co-branding", description: "AI-driven solutions brand open to co-branded product lines.", bookmarks: 42 },
  { id: "ip-002", name: "Gaming Universe", image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=80", category: "Creative Asset IP", isVerified: true, location: "Tokyo, Japan", region: "APAC", type: "Creative", subCategory: "Gaming", marketValue: "$3.7M", royalty: "6–10%", rights: "Merch · Digital · Toys", description: "Cross-platform gaming universe with a growing character roster.", bookmarks: 128 },
  { id: "ip-003", name: "Fashion Forward", image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80", category: "Creative Asset IP", isVerified: false, location: "Paris, France", region: "EMEA", type: "Creative", subCategory: "Fashion", marketValue: "$850K", royalty: "8–12%", rights: "Apparel · Accessories", description: "Award-winning design studio licensing capsule collections.", bookmarks: 64 },
  { id: "ip-004", name: "Wellness Retreat", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80", category: "Business IP", isVerified: true, location: "Bali, Indonesia", region: "APAC", type: "Business", subCategory: "Wellness", marketValue: "$2.5M", royalty: "4–7%", rights: "Franchise · Products", description: "Holistic wellness brand with global franchising opportunities.", bookmarks: 75 },
  { id: "ip-005", name: "Celebrity Brand Co", image: "https://images.unsplash.com/photo-1594434533760-02e0f3faaa68?auto=format&fit=crop&w=800&q=80", category: "Business IP", isVerified: true, location: "Los Angeles, USA", region: "North America", type: "Creative", subCategory: "Celebrities & Sports Stars", marketValue: "$7.2M", royalty: "10–15%", rights: "Endorsement · Merch", description: "Celebrity-endorsed product line with international distribution.", bookmarks: 203 },
  { id: "ip-006", name: "Automotive Design Masters", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80", category: "Creative Asset IP", isVerified: true, location: "Munich, Germany", region: "EMEA", type: "Creative", subCategory: "Automotive", marketValue: "$5.4M", royalty: "5–9%", rights: "Scale models · Apparel", description: "Concept-vehicle design studio licensing iconic silhouettes.", bookmarks: 91 },
];

const tabs = [
  { v: "all", l: "All IPs" },
  { v: "Creative", l: "Creative assets" },
  { v: "Business", l: "Brands & business" },
];
const categories = ["All", "Tech", "Gaming", "Fashion", "Wellness", "Automotive", "Celebrities & Sports Stars"];
const regions = ["Global", "North America", "EMEA", "APAC"];

const chip = (active: boolean) =>
  `px-3.5 py-1.5 rounded-full text-sm transition-all border ${active ? "bg-lm-ink text-background border-lm-ink" : "bg-background/70 text-lm-body border-lm-line hover:border-lm-accent/40 hover:text-lm-ink"}`;

const LiveIPs = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [region, setRegion] = useState("Global");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [saved, setSaved] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const list = useMemo(() => ipsData.filter((ip) =>
    (tab === "all" || ip.type === tab) &&
    (cat === "All" || ip.subCategory === cat) &&
    (region === "Global" || ip.region === region) &&
    (!q || `${ip.name} ${ip.description}`.toLowerCase().includes(q.toLowerCase()))
  ), [tab, q, cat, region]);

  const toggleSave = (ip: any) => {
    const on = !saved.includes(ip.id);
    setSaved(on ? [...saved, ip.id] : saved.filter((x) => x !== ip.id));
    toast({ title: on ? "Added to your watchlist" : "Removed from watchlist", description: ip.name });
  };

  const reset = () => { setTab("all"); setQ(""); setCat("All"); setRegion("Global"); };

  return (
    <div className="lm-page min-h-screen flex flex-col font-lm">
      <Navbar />
      <main className="flex-grow pt-28">
        <section className="container mx-auto px-4 md:px-6 pb-10">
          <p className="lm-eyebrow">Licenseme Exchange</p>
          <h1 className="font-display text-5xl md:text-6xl text-lm-ink mt-3 leading-[1.05] max-w-3xl">
            Live IPs, <em className="text-lm-accent">ready to license.</em>
          </h1>
          <p className="text-lg text-lm-body mt-4 max-w-2xl">
            Discover verified creative assets and brands available for licensing, co-branding and partnerships across global territories.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8 max-w-3xl">
            {[["Listed IPs", ipsData.length], ["Verified", ipsData.filter((i) => i.isVerified).length], ["Territories", 14], ["Avg. royalty", "7.4%"]].map(([l, v]) => (
              <div key={l as string} className="lm-glass rounded-2xl px-4 py-3">
                <div className="text-2xl font-semibold text-lm-ink">{v}</div>
                <div className="text-xs text-lm-body">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="sticky top-16 z-20 py-3">
          <div className="container mx-auto px-4 md:px-6">
            <div className="lm-glass rounded-2xl p-3 flex flex-col lg:flex-row gap-3 lg:items-center">
              <div className="flex gap-1 bg-lm-canvas rounded-xl p-1">
                {tabs.map((t) => (
                  <button key={t.v} onClick={() => setTab(t.v)} className={`px-3 py-1.5 rounded-lg text-sm transition-all ${tab === t.v ? "bg-background shadow-sm text-lm-ink font-medium" : "text-lm-body hover:text-lm-ink"}`}>{t.l}</button>
                ))}
              </div>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-lm-body" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brands, characters, designs…" className="w-full h-10 pl-9 pr-3 rounded-xl bg-background/80 border border-lm-line text-sm text-lm-ink outline-none focus:ring-2 focus:ring-lm-accent/25" />
              </div>
              <div className="flex items-center gap-1">
                <Globe2 className="h-4 w-4 text-lm-body mr-1" />
                {regions.map((r) => <button key={r} onClick={() => setRegion(r)} className={chip(region === r)}>{r}</button>)}
              </div>
              <div className="flex gap-1">
                <button aria-label="Grid view" onClick={() => setView("grid")} className={`p-2 rounded-lg ${view === "grid" ? "bg-lm-accent-soft text-lm-accent" : "text-lm-body"}`}><LayoutGrid className="h-4 w-4" /></button>
                <button aria-label="List view" onClick={() => setView("list")} className={`p-2 rounded-lg ${view === "list" ? "bg-lm-accent-soft text-lm-accent" : "text-lm-body"}`}><List className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {categories.map((c) => <button key={c} onClick={() => setCat(c)} className={chip(cat === c)}>{c === "Celebrities & Sports Stars" ? "Celebrities & Sports" : c}</button>)}
            </div>
          </div>
        </div>

        <section className="container mx-auto px-4 md:px-6 py-8">
          <p className="text-sm text-lm-body mb-4">{list.length} {list.length === 1 ? "IP" : "IPs"} available</p>
          {list.length === 0 ? (
            <div className="lm-glass rounded-3xl text-center py-20">
              <p className="text-lm-ink text-lg font-medium">No IPs match these filters.</p>
              <button onClick={reset} className="lm-btn-ghost mt-4">Clear filters</button>
            </div>
          ) : (
            <div className={view === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
              {list.map((ip) => (
                <article key={ip.id} className={`group lm-glass rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${view === "list" ? "md:flex" : ""}`}>
                  <div className={`relative overflow-hidden ${view === "list" ? "md:w-72 shrink-0 aspect-[16/10] md:aspect-auto" : "aspect-[16/10]"}`}>
                    <img src={ip.image} alt={`${ip.name} — ${ip.subCategory} IP`} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-background/85 backdrop-blur text-lm-ink">{ip.category}</span>
                    <button onClick={() => toggleSave(ip)} aria-label="Save to watchlist" className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-background/85 backdrop-blur text-lm-ink hover:text-lm-accent">
                      <Bookmark className={`h-4 w-4 ${saved.includes(ip.id) ? "fill-current text-lm-accent" : ""}`} />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-lm-ink flex items-center gap-1.5">
                          {ip.name}
                          {ip.isVerified && <BadgeCheck className="h-4 w-4 text-lm-mint" aria-label="Verified" />}
                        </h3>
                        <p className="text-xs text-lm-body flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" />{ip.location}</p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-lm-accent-soft text-lm-accent whitespace-nowrap">{ip.subCategory === "Celebrities & Sports Stars" ? "Celebrity" : ip.subCategory}</span>
                    </div>
                    <p className="text-sm text-lm-body mt-3">{ip.description}</p>
                    <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-2xl bg-lm-canvas">
                      <div><div className="text-[11px] text-lm-body">Value</div><div className="text-sm font-semibold text-lm-ink">{ip.marketValue}</div></div>
                      <div><div className="text-[11px] text-lm-body">Royalty</div><div className="text-sm font-semibold text-lm-mint">{ip.royalty}</div></div>
                      <div><div className="text-[11px] text-lm-body">Rights</div><div className="text-xs font-medium text-lm-ink leading-tight">{ip.rights}</div></div>
                    </div>
                    <div className="flex items-center gap-2 mt-auto pt-4">
                      <button onClick={() => navigate(`/dashboard/agreement-builder?ipId=${ip.id}`)} className="lm-btn flex-1 justify-center text-sm">Draft agreement <ArrowUpRight className="h-4 w-4" /></button>
                      <button onClick={() => { setSelected(ip); setModalOpen(true); }} className="lm-btn-ghost text-sm">Partner</button>
                      <button aria-label="Download certificate" onClick={() => toast({ title: "Preparing certificate", description: ip.name })} className="h-10 w-10 grid place-items-center rounded-full border border-lm-line text-lm-body hover:text-lm-ink"><FileDown className="h-4 w-4" /></button>
                    </div>
                    <button onClick={() => navigate(`/dashboard/ip-profile/${ip.id}`)} className="text-xs text-lm-body hover:text-lm-accent mt-3 self-start">View full profile →</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <RequestPartnershipModal isOpen={modalOpen} onClose={() => setModalOpen(false)} ip={selected} />
    </div>
  );
};

export default LiveIPs;
