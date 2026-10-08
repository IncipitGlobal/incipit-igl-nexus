import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Info, MapPin, Globe2, TrendingUp, Briefcase, Factory, ShoppingBag, Scale, Landmark, Truck, ArrowUpRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const THESIS = [
  {
    icon: MapPin,
    title: "Local businesses",
    points: ["License international brands without heavy cross-border legal fees", "Manufacture and sell locally with clear, verified rights", "Get found by global brands looking for regional partners"],
  },
  {
    icon: Globe2,
    title: "Global brands",
    points: ["Enter new territories through vetted local partners", "Royalties tracked and collected automatically", "Rights protected with verifiable certificates"],
  },
  {
    icon: TrendingUp,
    title: "Licenseme network",
    points: ["Every new partner adds supply, demand and deal flow", "Real transaction volume, not speculation", "Shared growth: partners earn as the network expands"],
  },
];

const VERTICALS = [
  { icon: Briefcase, name: "Licensing agencies & talent reps", example: "e.g. “Northstar Licensing Group”", opp: "Represent more IPs across more territories with one deal desk." },
  { icon: Factory, name: "Manufacturers (OEM / ODM)", example: "e.g. “Delta Craft Manufacturing”", opp: "Turn spare capacity into licensed product lines." },
  { icon: ShoppingBag, name: "Retail & e-commerce", example: "e.g. “Harbor Street Retail”", opp: "Stock exclusive licensed collections with clean rights." },
  { icon: Scale, name: "IP law firms", example: "e.g. “Meridian IP Counsel”", opp: "Offer registration, enforcement and contract review to platform users." },
  { icon: Landmark, name: "Museums & heritage archives", example: "e.g. “Old Harbour Heritage Trust”", opp: "Monetise archives through respectful, controlled licensing." },
  { icon: Truck, name: "Technology & logistics", example: "e.g. “Bluepath Logistics”", opp: "Power fulfilment, payments and verification for licensed goods." },
];

const TIERS = [
  { name: "Certified Manufacturer", desc: "Production partners verified for quality and compliance.", perks: ["Priority access to briefs", "Verified factory badge", "Quality audit support"] },
  { name: "Authorized Agency", desc: "Agents and reps bringing IPs and licensees to the network.", perks: ["Revenue share on deals", "Co-marketing", "Dedicated deal desk"] },
  { name: "Global Distribution", desc: "Retail, e-commerce and logistics networks across regions.", perks: ["Exclusive collection drops", "Territory rights", "Joint growth plans"] },
];

const Partners = () => {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ company: "", email: "", category: VERTICALS[0].name, tier: TIERS[0].name, territory: "", volume: "" });
  const field = "w-full px-3 py-2.5 rounded-xl bg-background/70 border border-lm-line text-lm-ink focus:outline-none focus:ring-2 focus:ring-lm-accent/30";
  const valid = form.company.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  const apply = (tier?: string) => {
    if (tier) setForm((f) => ({ ...f, tier }));
    setOpen(true);
  };

  return (
    <div className="lm-page font-lm min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <header className="max-w-3xl mb-8">
            <span className="lm-eyebrow">Partner ecosystem</span>
            <h1 className="font-display text-5xl md:text-6xl text-lm-ink leading-[1.05] mt-3">
              Grow locally. <em>License globally.</em>
            </h1>
            <p className="text-lm-body text-lg mt-4">
              Licenseme connects businesses and brands of every size to new licensing opportunities — in their own city and across the world. As partners grow, the network grows with them.
            </p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => apply()} className="lm-btn">Join the partner network</button>
              <Link to="/partnership" className="lm-btn-ghost">Partnership models</Link>
            </div>
          </header>

          <div className="lm-glass rounded-2xl p-5 mb-14 flex gap-3 items-start border-l-4 border-l-lm-accent">
            <Info className="h-5 w-5 text-lm-accent shrink-0 mt-0.5" />
            <p className="text-sm text-lm-body">
              <strong className="text-lm-ink">Illustrative names.</strong> All company names, examples and figures on this page are fictitious. They show the kinds of partners that can benefit from Licenseme. The network is open to qualified applicants, locally and internationally.
            </p>
          </div>

          <section className="mb-16">
            <h2 className="lm-h2 font-display text-4xl text-lm-ink mb-6">Who wins — and how</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {THESIS.map((t) => (
                <div key={t.title} className="lm-glass rounded-3xl p-6 hover:-translate-y-1 transition-transform">
                  <div className="h-11 w-11 rounded-xl bg-lm-accent-soft text-lm-accent grid place-items-center mb-4"><t.icon className="h-5 w-5" /></div>
                  <h3 className="font-display text-2xl text-lm-ink">{t.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-lm-body"><Check className="h-4 w-4 text-lm-accent shrink-0 mt-0.5" />{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-display text-4xl text-lm-ink mb-2">Partners who can benefit</h2>
            <p className="text-lm-body mb-6">Six high-growth areas where Licenseme opens new business today.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {VERTICALS.map((v) => (
                <button
                  key={v.name}
                  onClick={() => { setForm((f) => ({ ...f, category: v.name })); setOpen(true); }}
                  className="lm-glass rounded-2xl p-6 text-left group hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <v.icon className="h-6 w-6 text-lm-accent" />
                    <ArrowUpRight className="h-4 w-4 text-lm-body group-hover:text-lm-accent transition-colors" />
                  </div>
                  <h3 className="font-semibold text-lm-ink mt-4">{v.name}</h3>
                  <p className="text-xs text-lm-body italic mt-0.5">{v.example}</p>
                  <p className="text-sm text-lm-body mt-3">{v.opp}</p>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-4xl text-lm-ink mb-6">Partner tiers</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {TIERS.map((t, i) => (
                <div key={t.name} className={`lm-glass rounded-3xl p-6 flex flex-col ${i === 1 ? "ring-2 ring-lm-accent/40" : ""}`}>
                  <h3 className="font-display text-2xl text-lm-ink">{t.name}</h3>
                  <p className="text-sm text-lm-body mt-1">{t.desc}</p>
                  <ul className="mt-4 space-y-2 flex-1">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-lm-ink"><Check className="h-4 w-4 text-lm-accent mt-0.5" />{p}</li>
                    ))}
                  </ul>
                  <button onClick={() => apply(t.name)} className={`${i === 1 ? "lm-btn" : "lm-btn-ghost"} mt-6 justify-center`}>Apply</button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="font-lm max-w-lg">
          <DialogHeader><DialogTitle className="font-display text-2xl text-lm-ink">Join the partner network</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <input className={field} placeholder="Company name *" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <input className={field} type="email" placeholder="Work email *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <select className={field} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {VERTICALS.map((v) => <option key={v.name}>{v.name}</option>)}
            </select>
            <select className={field} value={form.tier} onChange={(e) => setForm({ ...form, tier: e.target.value })}>
              {TIERS.map((t) => <option key={t.name}>{t.name}</option>)}
            </select>
            <input className={field} placeholder="Territories (e.g. Italy, EU, Global)" value={form.territory} onChange={(e) => setForm({ ...form, territory: e.target.value })} />
            <input className={field} placeholder="Annual volume (optional)" value={form.volume} onChange={(e) => setForm({ ...form, volume: e.target.value })} />
          </div>
          <button
            className="lm-btn w-full justify-center mt-4"
            disabled={!valid}
            onClick={() => { toast({ title: "Application received", description: "Our partner team will be in touch." }); setOpen(false); }}
          >
            Send application
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Partners;
