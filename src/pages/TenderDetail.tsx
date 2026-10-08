import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Calendar, Globe2, Bookmark, Check, Users, Eye, MessageSquare, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const BRIEF = {
  title: "Automotive Heritage Collection",
  organization: "Turin Motor Heritage",
  type: "Co-branding",
  category: "Automotive",
  deadline: "2026-12-15",
  image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1600",
  gallery: [
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800",
  ],
  summary:
    "A heritage motor museum is seeking partners to co-brand a limited collection inspired by 1960s Italian automotive design — apparel, accessories, home objects and collectibles.",
  terms: [
    { label: "Advance budget", value: "$50,000 – $150,000" },
    { label: "Royalty", value: "8% – 14% net wholesale" },
    { label: "Territories", value: "EU · North America · Japan · UAE" },
    { label: "Term", value: "3 years + renewal option" },
  ],
  participants: 7,
  views: 245,
};

const TABS = {
  scope: {
    label: "Scope & deliverables",
    items: [
      "Capsule of 12–30 SKUs inspired by archival 1960s design",
      "Co-branded packaging and hang-tags approved by the curatorial team",
      "Launch campaign assets for museum and partner channels",
      "Optional limited numbered edition for collectors",
    ],
  },
  rights: {
    label: "IP & rights granted",
    items: [
      "Non-exclusive licence per product category, exclusive per territory on request",
      "Use of selected archival imagery, sketches and blueprints",
      "Museum name and seal on co-branded goods",
      "All rights recorded on a verifiable Licenseme certificate",
    ],
  },
  quality: {
    label: "Production standards",
    items: [
      "Documented experience in product development and manufacturing",
      "Pre-production samples approved before mass production",
      "Compliance with EU product safety and REACH requirements",
      "Quarterly sales reporting through the Licenseme royalty ledger",
    ],
  },
  timeline: {
    label: "Timeline & evaluation",
    items: [
      "Stage 1 · Concept pitch — closes Dec 15, 2026",
      "Stage 2 · Physical prototype — Feb 2027",
      "Stage 3 · Commercial launch — Sept 2027",
      "Evaluated on brand fit, quality, distribution reach and offer",
    ],
  },
} as const;

const QA = [
  { q: "Will partners get access to the museum's collector network?", a: "Yes — selected partners are introduced at the annual heritage festival.", who: "Elena R." },
  { q: "Is the brief open to all sectors?", a: "Fashion, home and accessories are prioritised; other proposals are welcome.", who: "Michael C." },
];

const TenderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [tab, setTab] = useState<keyof typeof TABS>("scope");
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ title: "", company: "", capability: "", links: "", price: "", lead: "" });
  const [question, setQuestion] = useState("");
  const [qa, setQa] = useState(QA.map((x) => ({ ...x, pending: false })));

  const days = Math.max(0, Math.ceil((new Date(BRIEF.deadline).getTime() - Date.now()) / 864e5));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const stepValid = [
    form.title.trim().length >= 3 && form.company.trim().length >= 2,
    form.capability.trim().length >= 20,
    true,
  ][step];

  const submit = () => {
    toast({ title: "Proposal submitted", description: `${BRIEF.organization} will review your pitch.` });
    setOpen(false);
    setStep(0);
    setForm({ title: "", company: "", capability: "", links: "", price: "", lead: "" });
  };

  const field = "w-full px-3 py-2.5 rounded-xl bg-background/70 border border-lm-line text-lm-ink focus:outline-none focus:ring-2 focus:ring-lm-accent/30";

  return (
    <div className="lm-page font-lm min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <Link to="/co-creation" className="inline-flex items-center gap-1 text-sm text-lm-body hover:text-lm-ink mb-6">
            <ArrowLeft className="h-4 w-4" /> All briefs
          </Link>

          <section className="grid lg:grid-cols-5 gap-6 mb-10">
            <div className="lg:col-span-3 grid grid-cols-3 grid-rows-2 gap-3 h-[420px]">
              <img src={BRIEF.image} alt={BRIEF.title} className="col-span-2 row-span-2 w-full h-full object-cover rounded-3xl" />
              {BRIEF.gallery.map((g) => (
                <img key={g} src={g} alt="" className="w-full h-full object-cover rounded-3xl" />
              ))}
            </div>
            <div className="lg:col-span-2 lm-glass rounded-3xl p-8 flex flex-col">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-lm-mint/20 text-lm-ink">
                  Open · closes in {days} days
                </span>
                <span className="text-xs px-3 py-1 rounded-full border border-lm-line text-lm-body inline-flex items-center gap-1">
                  <BadgeCheck className="h-3.5 w-3.5 text-lm-accent" /> Verified sponsor
                </span>
              </div>
              <p className="lm-eyebrow">{BRIEF.type} · {BRIEF.category} · Brief #{id}</p>
              <h1 className="font-display text-4xl text-lm-ink leading-tight mt-2">{BRIEF.title}</h1>
              <p className="text-sm text-lm-body mt-1">by {BRIEF.organization}</p>
              <p className="text-lm-body mt-4">{BRIEF.summary}</p>
              <div className="flex gap-4 text-xs text-lm-body mt-4">
                <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" />{BRIEF.participants} proposals</span>
                <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{BRIEF.views} views</span>
                <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />Dec 15, 2026</span>
              </div>
              <div className="mt-auto pt-6 flex gap-2">
                <button onClick={() => setOpen(true)} className="lm-btn flex-1 justify-center">Submit proposal</button>
                <button
                  onClick={() => { setSaved(!saved); toast({ title: saved ? "Removed from saved" : "Brief saved" }); }}
                  className="lm-btn-ghost"
                  aria-label="Save brief"
                >
                  {saved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {BRIEF.terms.map((t) => (
              <div key={t.label} className="lm-glass rounded-2xl p-5">
                <p className="text-xs uppercase tracking-wider text-lm-body">{t.label}</p>
                <p className="font-display text-2xl text-lm-ink mt-1">{t.value}</p>
              </div>
            ))}
          </section>

          <div className="grid lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 lm-glass rounded-3xl p-6 md:p-8">
              <div className="flex gap-1 p-1 rounded-full bg-lm-canvas border border-lm-line overflow-x-auto mb-6">
                {(Object.keys(TABS) as (keyof typeof TABS)[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className={`whitespace-nowrap text-sm px-4 py-2 rounded-full ${tab === k ? "bg-background text-lm-ink shadow-sm" : "text-lm-body"}`}
                  >
                    {TABS[k].label}
                  </button>
                ))}
              </div>
              <ul className="space-y-3">
                {TABS[tab].items.map((i) => (
                  <li key={i} className="flex gap-3 text-lm-ink">
                    <span className="mt-1 h-5 w-5 rounded-full bg-lm-accent-soft text-lm-accent grid place-items-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </section>

            <section className="lm-glass rounded-3xl p-6">
              <h2 className="font-display text-2xl text-lm-ink flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-lm-accent" /> Questions to the brand
              </h2>
              <div className="space-y-4 mt-4">
                {qa.map((x, i) => (
                  <div key={i} className="border-b border-lm-line pb-4 last:border-0">
                    <p className="text-sm text-lm-ink font-medium">{x.q}</p>
                    <p className="text-xs text-lm-body mt-0.5">asked by {x.who}</p>
                    {x.pending ? (
                      <p className="text-xs text-lm-body mt-2 italic">Awaiting answer from the brand</p>
                    ) : (
                      <p className="text-sm text-lm-body mt-2 pl-3 border-l-2 border-lm-accent">
                        <span className="text-[11px] font-semibold text-lm-accent block">Verified issuer answer</span>
                        {x.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (question.trim().length < 5) return;
                  setQa([...qa, { q: question.trim(), a: "", who: "You", pending: true }]);
                  setQuestion("");
                  toast({ title: "Question sent to the brand" });
                }}
              >
                <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask a question…" className={field} />
                <button className="lm-btn" aria-label="Send question"><Send className="h-4 w-4" /></button>
              </form>
            </section>
          </div>

          <p className="text-xs text-lm-body mt-8 inline-flex items-center gap-1">
            <Globe2 className="h-3.5 w-3.5" /> Sample brief for illustration. Organisation and figures are fictitious.
          </p>
        </div>
      </main>
      <Footer />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="font-lm max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-lm-ink">Submit your proposal</DialogTitle>
          </DialogHeader>
          <div className="flex gap-2 mb-2">
            {["Basics", "Capability", "Commercials"].map((s, i) => (
              <div key={s} className="flex-1">
                <div className={`h-1 rounded-full ${i <= step ? "bg-lm-accent" : "bg-lm-line"}`} />
                <p className={`text-xs mt-1 ${i === step ? "text-lm-ink" : "text-lm-body"}`}>{s}</p>
              </div>
            ))}
          </div>
          {step === 0 && (
            <div className="space-y-3">
              <input className={field} placeholder="Proposal title *" value={form.title} onChange={set("title")} />
              <input className={field} placeholder="Company name *" value={form.company} onChange={set("company")} />
            </div>
          )}
          {step === 1 && (
            <div className="space-y-3">
              <textarea className={`${field} min-h-[120px]`} placeholder="Capability statement (min. 20 characters) *" value={form.capability} onChange={set("capability")} />
              <input className={field} placeholder="Portfolio or sample links" value={form.links} onChange={set("links")} />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              <input className={field} placeholder="Target retail price (e.g. $89)" value={form.price} onChange={set("price")} />
              <input className={field} placeholder="Production lead time (e.g. 12 weeks)" value={form.lead} onChange={set("lead")} />
            </div>
          )}
          <div className="flex justify-between mt-4">
            <button className="lm-btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
            {step < 2 ? (
              <button className="lm-btn" disabled={!stepValid} onClick={() => setStep(step + 1)}>Continue</button>
            ) : (
              <button className="lm-btn" onClick={submit}>Send proposal</button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TenderDetail;
