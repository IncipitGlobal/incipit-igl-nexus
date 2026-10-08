import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Eye, Clock, Sparkles, ArrowUpRight, Mail } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContentArticles } from "@/hooks/useContentMagazine";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const FALLBACK = "https://images.unsplash.com/photo-1605600659908-0ef719419d41?q=80&w=1200";

const readTime = (a: any) => {
  const words = String(a.content || a.summary || "").replace(/<[^>]+>/g, " ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
};

const Blog = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"latest" | "trending" | "oldest">("latest");
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const { data: articles, isLoading } = useContentArticles({
    status: "published",
    search: searchQuery || undefined,
    category: selectedCategory !== "all" ? selectedCategory : undefined,
  });

  const categories = useMemo(
    () => ["all", ...Array.from(new Set((articles || []).flatMap((a) => a.categories || []).filter(Boolean)))],
    [articles]
  );

  const sorted = useMemo(() => {
    const s = [...(articles || [])];
    if (sortBy === "trending") s.sort((a, b) => (b.view_count || 0) - (a.view_count || 0));
    if (sortBy === "oldest")
      s.sort((a, b) => new Date(a.published_at || a.created_at).getTime() - new Date(b.published_at || b.created_at).getTime());
    return s;
  }, [articles, sortBy]);

  const featured = sorted[0];
  const rest = sorted.slice(1);
  const trending = useMemo(
    () => [...(articles || [])].sort((a, b) => (b.view_count || 0) - (a.view_count || 0)).slice(0, 5),
    [articles]
  );
  const tags = useMemo(
    () => Array.from(new Set((articles || []).flatMap((a) => a.tags || []).filter(Boolean))).slice(0, 14),
    [articles]
  );

  const fmt = (d: string | null) => {
    if (!d) return "";
    try { return format(new Date(d), "MMM d, yyyy"); } catch { return d; }
  };
  const isNew = (d: string | null) => !!d && Date.now() - new Date(d).getTime() < 7 * 864e5;

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      toast({ title: "Enter a valid email", variant: "destructive" });
      return;
    }
    setSubscribing(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: clean, source: "blog" });
    setSubscribing(false);
    if (error && !String(error.message).includes("duplicate")) {
      toast({ title: "Could not subscribe", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "You're subscribed", description: "The Licenseme deal digest is on its way." });
    setEmail("");
  };

  return (
    <div className="lm-page font-lm min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <header className="mb-10 max-w-3xl">
            <span className="lm-eyebrow">Licenseme Intelligence</span>
            <h1 className="font-display text-5xl md:text-6xl text-lm-ink leading-[1.05] mt-3">
              The editorial desk for <em>global IP</em> monetization.
            </h1>
            <p className="text-lm-body mt-4 text-lg">
              Deal analysis, licensing playbooks and cross-border insight for brands, creators and manufacturers.
            </p>
          </header>

          {isLoading ? (
            <Skeleton className="w-full h-[420px] rounded-3xl mb-12" />
          ) : featured ? (
            <Link
              to={`/blog/${featured.slug || featured.id}`}
              className="lm-glass group grid md:grid-cols-5 rounded-3xl overflow-hidden mb-12 hover:shadow-xl transition-shadow"
            >
              <div className="md:col-span-3 relative overflow-hidden min-h-[280px]">
                <img
                  src={featured.featured_image_url || FALLBACK}
                  onError={(e) => ((e.currentTarget as HTMLImageElement).src = FALLBACK)}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-lm-accent-soft text-lm-accent">Spotlight</span>
                  {featured.categories?.slice(0, 2).map((c) => (
                    <span key={c} className="text-xs px-3 py-1 rounded-full border border-lm-line text-lm-body">{c}</span>
                  ))}
                  {isNew(featured.published_at) && (
                    <span className="text-xs px-3 py-1 rounded-full bg-lm-mint/20 text-lm-ink inline-flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> New
                    </span>
                  )}
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-lm-ink leading-tight line-clamp-3">{featured.title}</h2>
                <p className="text-lm-body mt-3 line-clamp-3">{featured.summary}</p>
                <div className="flex items-center gap-4 text-sm text-lm-body mt-6">
                  <span>{fmt(featured.published_at)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{readTime(featured)} min</span>
                  <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{featured.view_count || 0}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-lm-accent font-semibold">
                  Read the story <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ) : null}

          {/* Filter rail */}
          <div className="lm-glass sticky top-20 z-20 rounded-2xl p-3 mb-10 flex flex-col lg:flex-row gap-3 lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-lm-body" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles…"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-background/70 border border-lm-line text-lm-ink placeholder:text-lm-body/70 focus:outline-none focus:ring-2 focus:ring-lm-accent/30"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`whitespace-nowrap text-sm px-4 py-2 rounded-full border transition ${
                    selectedCategory === c
                      ? "bg-lm-ink text-background border-lm-ink"
                      : "border-lm-line text-lm-body hover:text-lm-ink bg-background/60"
                  }`}
                >
                  {c === "all" ? "All topics" : c}
                </button>
              ))}
            </div>
            <div className="flex gap-1 p-1 rounded-full bg-lm-canvas border border-lm-line">
              {(["latest", "trending", "oldest"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSortBy(s)}
                  className={`text-xs px-3 py-1.5 rounded-full capitalize ${sortBy === s ? "bg-background text-lm-ink shadow-sm" : "text-lm-body"}`}
                >
                  {s === "trending" ? "Most read" : s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <section className="lg:col-span-8">
              {isLoading ? (
                <div className="grid sm:grid-cols-2 gap-6">
                  {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-80 rounded-2xl" />)}
                </div>
              ) : rest.length === 0 && !featured ? (
                <div className="lm-glass rounded-2xl p-12 text-center text-lm-body">No articles match your filters yet.</div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6">
                  {rest.map((p) => (
                    <Link
                      key={p.id}
                      to={`/blog/${p.slug || p.id}`}
                      className="lm-glass group rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={p.featured_image_url || FALLBACK}
                          onError={(e) => ((e.currentTarget as HTMLImageElement).src = FALLBACK)}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex gap-2 mb-3 flex-wrap">
                          {p.categories?.slice(0, 1).map((c) => (
                            <span key={c} className="text-[11px] uppercase tracking-wider text-lm-accent font-semibold">{c}</span>
                          ))}
                          {isNew(p.published_at) && <span className="text-[11px] uppercase tracking-wider text-lm-ink">· New</span>}
                        </div>
                        <h3 className="font-display text-2xl text-lm-ink leading-snug line-clamp-2">{p.title}</h3>
                        <p className="text-sm text-lm-body mt-2 line-clamp-2 flex-1">{p.summary}</p>
                        <div className="flex items-center gap-3 text-xs text-lm-body mt-4 pt-4 border-t border-lm-line">
                          <span>{fmt(p.published_at)}</span>
                          <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{readTime(p)} min</span>
                          <span className="inline-flex items-center gap-1 ml-auto"><Eye className="h-3 w-3" />{p.view_count || 0}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <aside className="lg:col-span-4 space-y-6">
              <form onSubmit={subscribe} className="lm-glass rounded-2xl p-6">
                <div className="h-10 w-10 rounded-xl bg-lm-accent-soft text-lm-accent grid place-items-center mb-4">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-lm-ink">The weekly deal digest</h3>
                <p className="text-sm text-lm-body mt-1 mb-4">Licensing moves, royalty benchmarks and new briefs — every Thursday.</p>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3 py-2.5 rounded-xl bg-background/70 border border-lm-line text-lm-ink focus:outline-none focus:ring-2 focus:ring-lm-accent/30"
                />
                <button type="submit" disabled={subscribing} className="lm-btn w-full mt-3 justify-center">
                  {subscribing ? "Subscribing…" : "Subscribe"}
                </button>
              </form>

              <div className="lm-glass rounded-2xl p-6">
                <h3 className="lm-eyebrow mb-4">Most read</h3>
                <ol className="space-y-4">
                  {trending.map((a, i) => (
                    <li key={a.id}>
                      <Link to={`/blog/${a.slug || a.id}`} className="flex gap-3 group">
                        <span className="font-display text-3xl text-lm-accent/60 leading-none w-6">{i + 1}</span>
                        <span className="text-sm text-lm-ink group-hover:text-lm-accent line-clamp-2">{a.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>

              {tags.length > 0 && (
                <div className="lm-glass rounded-2xl p-6">
                  <h3 className="lm-eyebrow mb-4">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSearchQuery(t)}
                        className="text-xs px-3 py-1.5 rounded-full border border-lm-line text-lm-body hover:text-lm-ink bg-background/60"
                      >
                        #{t}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
