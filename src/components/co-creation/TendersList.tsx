import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ThumbsUp, Bookmark, MessageSquare, CalendarClock, MapPin, Sparkles } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const MOCK_OPPORTUNITIES = [
  {
    id: "1",
    title: "Automotive Heritage Museum Collection",
    type: "co-branding",
    category: "automotive",
    country: "it",
    prize: "25k-100k",
    organization: "Turin Motor Heritage",
    deadline: "2025-06-30",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=400",
    featured: true,
    description: "Seeking partners to co-brand a limited edition collection inspired by classic automotive designs from the 1960s.",
    votes: 42,
    shares: 18,
    comments: 7
  },
  {
    id: "2",
    title: "Digital Art Competition",
    type: "competition",
    category: "art",
    country: "global",
    prize: "over100k",
    organization: "Licenseme Studio",
    deadline: "2025-07-15",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?q=80&w=400",
    featured: false,
    description: "Global competition for digital artists to create collections that will be featured across Licenseme partner channels.",
    votes: 128,
    shares: 64,
    comments: 25
  },
  {
    id: "3",
    title: "Wellness Product Development Tender",
    type: "tender",
    category: "wellness",
    country: "us",
    prize: "5k-25k",
    organization: "NaturEssence Labs",
    deadline: "2025-08-10",
    image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?q=80&w=400",
    featured: false,
    description: "Seeking innovative wellness product concepts for co-development with established wellness brands.",
    votes: 76,
    shares: 31,
    comments: 12
  },
  {
    id: "4",
    title: "Museum Exhibition Collaboration",
    type: "event",
    category: "art",
    country: "fr",
    prize: "25k-100k",
    organization: "Paris Cultural Institute",
    deadline: "2025-09-01",
    image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?q=80&w=400",
    featured: true,
    description: "Partner with leading museums for a traveling exhibition showcasing the intersection of technology and traditional art.",
    votes: 94,
    shares: 47,
    comments: 20
  },
  {
    id: "5",
    title: "Gaming Character Design Contest",
    type: "competition",
    category: "gaming",
    country: "jp",
    prize: "5k-25k",
    organization: "NextGen Games",
    deadline: "2025-07-20",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=400",
    featured: false,
    description: "Create original characters that could be featured in upcoming game titles with royalty agreements.",
    votes: 156,
    shares: 89,
    comments: 34
  },
  {
    id: "6",
    title: "Tech Startup Co-branding Initiative",
    type: "co-branding",
    category: "tech",
    country: "us",
    prize: "under5k",
    organization: "InnovateHub",
    deadline: "2025-08-15",
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?q=80&w=400",
    featured: false,
    description: "Opportunity for tech startups to co-brand products with established industry leaders.",
    votes: 64,
    shares: 27,
    comments: 9
  }
];

interface TendersListProps {
  typeFilter?: string;
  countryFilter?: string;
  categoryFilter?: string;
  prizeFilter?: string;
}

const TYPE_LABEL: Record<string, string> = { "co-branding": "Co-branding", tender: "Tender", event: "Event", competition: "Competition" };
const CAT_LABEL: Record<string, string> = { art: "Art & Design", automotive: "Automotive", celebrity: "Celebrities & Sports", fashion: "Fashion", gaming: "Gaming", wellness: "Wellness", tech: "Tech", music: "Music", education: "Education" };
const PRIZE_LABEL: Record<string, string> = { under5k: "Under $5K", "5k-25k": "$5K–$25K", "25k-100k": "$25K–$100K", over100k: "$100K+" };
const COUNTRY_LABEL: Record<string, string> = { it: "Italy", us: "United States", fr: "France", jp: "Japan", global: "Global" };

const daysLeft = (d: string) => Math.ceil((new Date(d).getTime() - Date.now()) / 86400000);

const TendersList: React.FC<TendersListProps> = ({ typeFilter = "", countryFilter = "", categoryFilter = "", prizeFilter = "" }) => {
  const [items, setItems] = useState(MOCK_OPPORTUNITIES);
  const [voted, setVoted] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  const list = items.filter((o) =>
    (!typeFilter || typeFilter === "all" || o.type === typeFilter) &&
    (!countryFilter || countryFilter === "all" || o.country === countryFilter) &&
    (!categoryFilter || categoryFilter === "all" || o.category === categoryFilter) &&
    (!prizeFilter || prizeFilter === "all" || o.prize === prizeFilter)
  );

  const vote = (id: string) => {
    const on = !voted.includes(id);
    setVoted(on ? [...voted, id] : voted.filter((x) => x !== id));
    setItems((p) => p.map((o) => (o.id === id ? { ...o, votes: o.votes + (on ? 1 : -1) } : o)));
  };
  const save = (id: string) => {
    const on = !saved.includes(id);
    setSaved(on ? [...saved, id] : saved.filter((x) => x !== id));
    toast({ title: on ? "Saved to your briefs" : "Removed from saved briefs" });
  };

  if (list.length === 0) {
    return (
      <div className="lm-glass rounded-3xl text-center py-20">
        <p className="text-lm-ink text-lg font-medium">No opportunities match these filters.</p>
        <Link to="/co-creation" className="lm-btn-ghost mt-4">Clear filters</Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-lm-body mb-4">{list.length} open {list.length === 1 ? "opportunity" : "opportunities"}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((o) => {
          const left = daysLeft(o.deadline);
          const closed = left <= 0;
          return (
            <article key={o.id} className="group lm-glass rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={o.image} alt={o.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-background/85 backdrop-blur text-lm-ink">{TYPE_LABEL[o.type] || o.type}</span>
                {o.featured && <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium bg-lm-warm text-background flex items-center gap-1"><Sparkles className="h-3 w-3" />Featured</span>}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs text-lm-body">{o.organization} · {CAT_LABEL[o.category] || o.category}</p>
                <Link to={`/co-creation/${o.id}`} className="text-lg font-semibold text-lm-ink mt-1 hover:text-lm-accent">{o.title}</Link>
                <p className="text-sm text-lm-body mt-2 line-clamp-3">{o.description}</p>
                <div className="grid grid-cols-2 gap-2 mt-4 p-3 rounded-2xl bg-lm-canvas">
                  <div><div className="text-[11px] text-lm-body">Prize / budget</div><div className="text-sm font-semibold text-lm-mint">{PRIZE_LABEL[o.prize] || o.prize}</div></div>
                  <div><div className="text-[11px] text-lm-body flex items-center gap-1"><MapPin className="h-3 w-3" />Territory</div><div className="text-sm font-semibold text-lm-ink">{COUNTRY_LABEL[o.country] || o.country}</div></div>
                </div>
                <div className={`mt-3 inline-flex items-center gap-1.5 self-start text-xs px-2.5 py-1 rounded-full ${closed ? "bg-muted text-muted-foreground" : left <= 14 ? "bg-lm-warm/15 text-lm-warm" : "bg-lm-accent-soft text-lm-accent"}`}>
                  <CalendarClock className="h-3 w-3" />
                  {closed ? `Closed ${new Date(o.deadline).toLocaleDateString()}` : `${left} days left`}
                </div>
                <div className="flex items-center justify-between mt-auto pt-4">
                  <div className="flex items-center gap-1 text-lm-body">
                    <button onClick={() => vote(o.id)} aria-label="Upvote" className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm hover:bg-lm-canvas ${voted.includes(o.id) ? "text-lm-accent" : ""}`}><ThumbsUp className="h-4 w-4" />{o.votes}</button>
                    <Link to={`/co-creation/${o.id}#comments`} className="flex items-center gap-1 px-2 py-1 rounded-full text-sm hover:bg-lm-canvas"><MessageSquare className="h-4 w-4" />{o.comments}</Link>
                    <button onClick={() => save(o.id)} aria-label="Save" className={`p-1.5 rounded-full hover:bg-lm-canvas ${saved.includes(o.id) ? "text-lm-accent" : ""}`}><Bookmark className={`h-4 w-4 ${saved.includes(o.id) ? "fill-current" : ""}`} /></button>
                  </div>
                  <Link to={`/co-creation/${o.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-lm-ink hover:text-lm-accent">View brief <ArrowUpRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default TendersList;
