import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, LayoutGrid, List, Plus, ArrowUpRight, Users, TrendingUp, ShieldCheck, Globe2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "@/hooks/use-toast";

const portfolioAssets = [
  {
    id: "1",
    title: "Revolutionary AI Algorithm",
    category: "Technology",
    type: "Patent",
    status: "Active",
    value: "$2.5M",
    roi: "+34%",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    description: "Advanced machine learning algorithm for predictive analytics",
    tags: ["AI", "Machine Learning", "Analytics"],
    licensees: 12,
    revenue: "$450K",
    expiry: "2034",
    rating: 4.8,
    views: 1247,
    shares: 89
  },
  {
    id: "2",
    title: "Sustainable Packaging Design",
    category: "Design",
    type: "Design Patent",
    status: "Active",
    value: "$850K",
    roi: "+28%",
    image: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80",
    description: "Eco-friendly packaging solution for consumer goods",
    tags: ["Sustainability", "Packaging", "Design"],
    licensees: 8,
    revenue: "$180K",
    expiry: "2029",
    rating: 4.6,
    views: 892,
    shares: 45
  },
  {
    id: "3",
    title: "Licenseme Brand Identity",
    category: "Branding",
    type: "Trademark",
    status: "Active",
    value: "$1.8M",
    roi: "+52%",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=800&q=80",
    description: "Comprehensive brand identity and trademark portfolio",
    tags: ["Brand", "Identity", "Global"],
    licensees: 6,
    revenue: "$320K",
    expiry: "Renewable",
    rating: 4.9,
    views: 2156,
    shares: 127
  },
  {
    id: "4",
    title: "Quantum Computing Framework",
    category: "Technology",
    type: "Trade Secret",
    status: "Confidential",
    value: "$4.2M",
    roi: "+67%",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    description: "Proprietary quantum computing optimization framework",
    tags: ["Quantum", "Computing", "Framework"],
    licensees: 3,
    revenue: "$680K",
    expiry: "Indefinite",
    rating: 5.0,
    views: 1834,
    shares: 203
  },
  {
    id: "5",
    title: "Wellness App Interface",
    category: "Digital",
    type: "Copyright",
    status: "Active",
    value: "$650K",
    roi: "+19%",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    description: "Award-winning mobile app interface for wellness tracking",
    tags: ["UI/UX", "Mobile", "Wellness"],
    licensees: 15,
    revenue: "$125K",
    expiry: "2075",
    rating: 4.4,
    views: 756,
    shares: 34
  },
  {
    id: "6",
    title: "Blockchain Security Protocol",
    category: "Technology",
    type: "Patent",
    status: "Pending",
    value: "$3.1M",
    roi: "Projected +45%",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    description: "Next-generation blockchain security and encryption protocol",
    tags: ["Blockchain", "Security", "Encryption"],
    licensees: 0,
    revenue: "$0",
    expiry: "2039",
    rating: 4.7,
    views: 1123,
    shares: 67
  }
];

const num = (v: string) => {
  const n = parseFloat(v.replace(/[^0-9.]/g, "")) || 0;
  return v.includes("M") ? n * 1e6 : v.includes("K") ? n * 1e3 : n;
};
const money = (n: number) => (n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : `$${Math.round(n / 1e3)}K`);
const statusTone: Record<string, string> = {
  Active: "bg-lm-mint/15 ring-1 ring-lm-mint/30 text-lm-mint",
  Pending: "bg-lm-warm/15 text-lm-warm",
  Confidential: "bg-lm-accent-soft text-lm-accent",
};
const types = ["all", ...Array.from(new Set(portfolioAssets.map((a) => a.type)))];

const IPPortfolio = () => {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("value");

  const list = useMemo(() => {
    const f = portfolioAssets.filter((a) =>
      (type === "all" || a.type === type) &&
      (!q || `${a.title} ${a.description} ${a.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
    );
    return [...f].sort((a, b) =>
      sort === "revenue" ? num(b.revenue) - num(a.revenue) : sort === "licensees" ? b.licensees - a.licensees : num(b.value) - num(a.value)
    );
  }, [q, type, sort]);

  const totalValue = portfolioAssets.reduce((s, a) => s + num(a.value), 0);
  const totalRevenue = portfolioAssets.reduce((s, a) => s + num(a.revenue), 0);
  const totalLicensees = portfolioAssets.reduce((s, a) => s + a.licensees, 0);
  const kpis = [
    { l: "Portfolio value", v: money(totalValue), i: ShieldCheck },
    { l: "Royalty revenue", v: money(totalRevenue), i: TrendingUp },
    { l: "Active licensees", v: totalLicensees, i: Users },
    { l: "Registered assets", v: portfolioAssets.length, i: Globe2 },
  ];

  return (
    <div className="lm-page min-h-screen flex flex-col font-lm">
      <Navbar />
      <main className="flex-grow pt-28">
        <section className="container mx-auto px-4 md:px-6 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="lm-eyebrow">IP Portfolio</p>
              <h1 className="font-display text-5xl md:text-6xl text-lm-ink mt-3 leading-[1.05] max-w-3xl">
                Every asset, <em className="text-lm-accent">earning in one view.</em>
              </h1>
              <p className="text-lg text-lm-body mt-4 max-w-2xl">
                Trademarks, designs, copyrights and know-how — with licensees, royalties and protection status side by side.
              </p>
            </div>
            <div className="flex gap-2">
              <Link to="/dashboard/ip-management/create" className="lm-btn"><Plus className="h-4 w-4" />Register IP</Link>
              <Link to="/dashboard/agreement-builder" className="lm-btn-ghost">Draft a deal</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {kpis.map(({ l, v, i: Icon }) => (
              <div key={l} className="lm-glass rounded-2xl p-4">
                <Icon className="h-4 w-4 text-lm-accent" />
                <div className="text-2xl font-semibold text-lm-ink mt-2">{v}</div>
                <div className="text-xs text-lm-body">{l}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="sticky top-16 z-20 py-3">
          <div className="container mx-auto px-4 md:px-6">
            <div className="lm-glass rounded-2xl p-3 flex flex-col lg:flex-row gap-3 lg:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-lm-body" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search assets or tags…" className="w-full h-10 pl-9 pr-3 rounded-xl bg-background/80 border border-lm-line text-sm text-lm-ink outline-none focus:ring-2 focus:ring-lm-accent/25" />
              </div>
              <div className="flex flex-wrap gap-1">
                {types.map((t) => (
                  <button key={t} onClick={() => setType(t)} className={`px-3 py-1.5 rounded-full text-sm border transition-all ${type === t ? "bg-lm-ink text-background border-lm-ink" : "border-lm-line text-lm-body hover:text-lm-ink"}`}>{t === "all" ? "All types" : t}</button>
                ))}
              </div>
              <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-xl border border-lm-line bg-background/80 px-3 text-sm text-lm-ink">
                <option value="value">Sort: value</option>
                <option value="revenue">Sort: revenue</option>
                <option value="licensees">Sort: licensees</option>
              </select>
              <div className="flex gap-1">
                <button aria-label="Grid view" onClick={() => setView("grid")} className={`p-2 rounded-lg ${view === "grid" ? "bg-lm-accent-soft text-lm-accent" : "text-lm-body"}`}><LayoutGrid className="h-4 w-4" /></button>
                <button aria-label="Ledger view" onClick={() => setView("list")} className={`p-2 rounded-lg ${view === "list" ? "bg-lm-accent-soft text-lm-accent" : "text-lm-body"}`}><List className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>

        <section className="container mx-auto px-4 md:px-6 py-8">
          {list.length === 0 ? (
            <div className="lm-glass rounded-3xl text-center py-20">
              <p className="text-lm-ink text-lg font-medium">No assets match your search.</p>
              <button onClick={() => { setQ(""); setType("all"); }} className="lm-btn-ghost mt-4">Clear filters</button>
            </div>
          ) : view === "grid" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {list.map((a) => (
                <article key={a.id} className="group lm-glass rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={a.image} alt={`${a.title} — ${a.type}`} loading="lazy" onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80"; }} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-background/90 backdrop-blur ${statusTone[a.status] || "bg-muted text-muted-foreground"}`}>{a.status}</span>
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium bg-background/85 backdrop-blur text-lm-ink">{a.type}</span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs text-lm-body">{a.category} · protected until {a.expiry}</p>
                    <h3 className="text-lg font-semibold text-lm-ink mt-1">{a.title}</h3>
                    <p className="text-sm text-lm-body mt-2">{a.description}</p>
                    <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-2xl bg-lm-canvas">
                      <div><div className="text-[11px] text-lm-body">Value</div><div className="text-sm font-semibold text-lm-ink">{a.value}</div></div>
                      <div><div className="text-[11px] text-lm-body">Revenue</div><div className="text-sm font-semibold text-lm-mint">{a.revenue}</div></div>
                      <div><div className="text-[11px] text-lm-body">Licensees</div><div className="text-sm font-semibold text-lm-ink">{a.licensees}</div></div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {a.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-lm-accent-soft text-lm-accent">{t}</span>)}
                    </div>
                    <div className="flex items-center justify-between mt-auto pt-4">
                      <span className="text-sm font-medium text-lm-mint">{a.roi}</span>
                      <Link to="/dashboard/agreement-builder" className="inline-flex items-center gap-1 text-sm font-semibold text-lm-ink hover:text-lm-accent">License this <ArrowUpRight className="h-4 w-4" /></Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="lm-glass rounded-3xl overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-lm-body border-b border-lm-line">
                    {["Asset", "Type", "Status", "Value", "Revenue", "Licensees", "Protection", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {list.map((a) => (
                    <tr key={a.id} className="border-b border-lm-line/60 last:border-0 hover:bg-background/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={a.image} alt="" className="h-10 w-14 rounded-lg object-cover" />
                          <span className="font-medium text-lm-ink">{a.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-lm-body">{a.type}</td>
                      <td className="px-4 py-3"><span className={`px-2.5 py-1 rounded-full text-xs ${statusTone[a.status] || "bg-muted"}`}>{a.status}</span></td>
                      <td className="px-4 py-3 font-semibold text-lm-ink">{a.value}</td>
                      <td className="px-4 py-3 font-semibold text-lm-mint">{a.revenue}</td>
                      <td className="px-4 py-3 text-lm-ink">{a.licensees}</td>
                      <td className="px-4 py-3 text-lm-body">{a.expiry}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => toast({ title: "Preparing certificate", description: a.title })} className="text-xs font-semibold text-lm-accent hover:underline">Certificate</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default IPPortfolio;
