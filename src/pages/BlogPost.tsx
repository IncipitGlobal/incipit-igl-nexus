
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import DOMPurify from "dompurify";
import { Helmet } from "react-helmet-async";
import { 
  Heart, Share, ArrowLeft, 
  Facebook, Twitter, Linkedin, Copy, Check, Eye, Calendar, Tag,
  TrendingUp, Clock, Sparkles, Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "@/components/ui/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useContentArticles } from "@/hooks/useContentMagazine";
import { format } from "date-fns";
import type { ContentArticle } from "@/hooks/useContentMagazine";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const { data: article, isLoading } = useQuery({
    queryKey: ['blog-post', slug],
    queryFn: async () => {
      let { data, error } = await supabase
        .from('content_articles')
        .select('*')
        .eq('slug', slug!)
        .eq('status', 'published')
        .single();

      if (error || !data) {
        const res = await supabase
          .from('content_articles')
          .select('*')
          .eq('id', slug!)
          .eq('status', 'published')
          .single();
        data = res.data;
        error = res.error;
      }

      if (error) throw error;
      return data as ContentArticle;
    },
    enabled: !!slug,
  });

  const { data: allArticles } = useContentArticles({ status: 'published' });

  useEffect(() => {
    if (article) setLikeCount(article.share_count || 0);
  }, [article]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    try { return format(new Date(dateStr), "MMM d, yyyy"); } catch { return dateStr; }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Link copied", description: "Article link has been copied to clipboard." });
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    toast({ title: "Subscribed!", description: "You've been added to our newsletter." });
    setNewsletterEmail("");
  };

  // Derive sections from all articles
  const trendingArticles = [...(allArticles || [])]
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .filter(a => a.id !== article?.id)
    .slice(0, 4);

  const latestArticles = [...(allArticles || [])]
    .filter(a => a.id !== article?.id)
    .slice(0, 4);

  const relatedArticles = allArticles
    ?.filter(a => a.id !== article?.id && a.categories?.some(c => article?.categories?.includes(c)))
    .slice(0, 3) || [];

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  // Render markdown-like content properly
  const renderContent = (content: string) => {
    // Convert markdown headings and bold to HTML
    let html = content
      .replace(/### (.*?)(\n|$)/g, '<h3 class="text-xl font-bold mt-8 mb-3 text-foreground">$1</h3>')
      .replace(/## (.*?)(\n|$)/g, '<h2 class="text-2xl font-bold mt-10 mb-4 text-foreground">$1</h2>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\* \*\*(.*?)\*\*/g, '<li class="ml-4 mb-2"><strong>$1</strong>')
      .replace(/^\* (.*?)$/gm, '<li class="ml-4 mb-2">$1</li>');
    
    // Wrap consecutive <li> in <ul>
    html = html.replace(/((?:<li[^>]*>.*?<\/li>\s*)+)/g, '<ul class="list-disc pl-6 my-4 space-y-1">$1</ul>');
    
    // Convert remaining newlines to paragraphs
    html = html.split('\n\n').map(p => {
      if (p.startsWith('<h') || p.startsWith('<ul')) return p;
      if (p.trim()) return `<p class="mb-4 leading-relaxed">${p.trim()}</p>`;
      return '';
    }).join('');

    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'a', 'br', 'span', 'blockquote', 'code', 'pre', 'img'],
      ALLOWED_ATTR: ['class', 'href', 'target', 'rel', 'src', 'alt', 'title'],
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-grow pt-24">
          <div className="container mx-auto px-4 max-w-4xl space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-[400px] w-full rounded-xl" />
            <Skeleton className="h-64 w-full" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-grow pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Article not found</h1>
            <Link to="/blog"><Button>Back to Blog</Button></Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const metaDescription = article.summary || (article.content || "").replace(/<[^>]+>/g, "").substring(0, 155);
  const readTime = Math.max(1, Math.ceil((article.content?.split(' ').length || 0) / 200));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{article.title} | Incipit Global Magazine</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        {article.featured_image_url && <meta property="og:image" content={article.featured_image_url} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={metaDescription} />
        {article.featured_image_url && <meta name="twitter:image" content={article.featured_image_url} />}
        <link rel="canonical" href={pageUrl} />
        {article.published_at && <meta property="article:published_time" content={article.published_at} />}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: metaDescription,
            image: article.featured_image_url || undefined,
            datePublished: article.published_at,
            author: { "@type": "Organization", name: "Incipit Global Magazine" },
            publisher: { "@type": "Organization", name: "Incipit Global Magazine" },
          })}
        </script>
      </Helmet>

      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Article */}
            <article className="lg:col-span-8">
              {/* Breadcrumb */}
              <nav className="flex items-center text-sm text-muted-foreground mb-6">
                <Link to="/blog">
                  <Button variant="ghost" size="sm" className="flex items-center gap-1 p-0 hover:bg-transparent">
                    <ArrowLeft className="h-4 w-4" /> Back to Magazine
                  </Button>
                </Link>
              </nav>

              {/* Categories */}
              <div className="flex items-center gap-2 flex-wrap mb-4">
                {article.categories?.map(cat => (
                  <Badge key={cat} className="bg-primary/10 text-primary border-0">{cat}</Badge>
                ))}
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-3 w-3" /> {readTime} min read
                </Badge>
                <Badge variant="outline" className="gap-1 text-green-600 border-green-200 bg-green-50">
                  <Sparkles className="h-3 w-3" /> New
                </Badge>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight text-foreground">{article.title}</h1>
              
              {/* Summary */}
              {article.summary && (
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed border-l-4 border-primary/30 pl-4 italic">{article.summary}</p>
              )}
              
              {/* Author & Meta */}
              <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">IG</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">Incipit Global Magazine</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-3 w-3" /> {formatDate(article.published_at)}
                      <span>•</span>
                      <Eye className="h-3 w-3" /> {article.view_count} views
                    </p>
                  </div>
                </div>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="sm" className="flex items-center gap-1">
                      <Share className="h-4 w-4" /> Share
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-2">
                    <div className="flex gap-2 p-1">
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" asChild>
                        <a href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer">
                          <Facebook className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" asChild>
                        <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer">
                          <Twitter className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" asChild>
                        <a href={`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" onClick={copyToClipboard}>
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Hero image */}
              {article.featured_image_url && (
                <div className="rounded-xl overflow-hidden mb-8">
                  <img
                    src={article.featured_image_url}
                    alt={article.title}
                    className="w-full object-cover max-h-[500px]"
                  />
                </div>
              )}
              
              {/* Article content */}
              <section
                className="prose prose-lg max-w-none mb-12 dark:prose-invert
                  prose-headings:text-foreground prose-p:text-foreground/85 prose-p:leading-relaxed
                  prose-strong:text-foreground prose-li:text-foreground/85"
                dangerouslySetInnerHTML={{ __html: renderContent(article.content || '') }}
              />

              {/* Tags */}
              {article.tags?.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap mb-8">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  {article.tags.map(tag => (
                    <span key={tag} className="text-sm bg-muted px-3 py-1 rounded-full text-muted-foreground">#{tag}</span>
                  ))}
                </div>
              )}
              
              {/* Engagement bar */}
              <div className="border-t border-b border-border py-4 my-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => { setLiked(!liked); setLikeCount(l => liked ? l - 1 : l + 1); }}
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Heart className={`h-5 w-5 ${liked ? 'fill-primary text-primary' : ''}`} />
                    <span>{likeCount}</span>
                  </button>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Eye className="h-4 w-4" /> {article.view_count} views</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {readTime} min read</span>
                </div>
              </div>

              {/* Newsletter CTA */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 my-8">
                <div className="flex items-start gap-3 mb-3">
                  <Mail className="h-6 w-6 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Subscribe to our Newsletter</h3>
                    <p className="text-sm text-muted-foreground">Get the latest licensing & IP monetization insights delivered to your inbox weekly.</p>
                  </div>
                </div>
                <form onSubmit={handleNewsletterSignup} className="flex gap-2 mt-4">
                  <Input 
                    type="email" 
                    placeholder="your.email@example.com" 
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit">Subscribe</Button>
                </form>
              </div>

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <section className="mt-12 pt-8 border-t border-border">
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Related Articles</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    {relatedArticles.map(related => (
                      <Link 
                        key={related.id} 
                        to={`/blog/${related.slug || related.id}`}
                        className="group hover:shadow-lg transition-shadow rounded-lg overflow-hidden bg-card border"
                      >
                        <div className="aspect-video overflow-hidden">
                          <img 
                            src={related.featured_image_url || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&q=80"}
                            alt={related.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-4">
                          <span className="text-xs text-muted-foreground">{formatDate(related.published_at)}</span>
                          <h4 className="font-bold mt-1 group-hover:text-primary transition-colors line-clamp-2">{related.title}</h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Trending */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-foreground">
                  <TrendingUp className="h-5 w-5 text-primary" /> Trending
                </h3>
                <div className="space-y-4">
                  {trendingArticles.map((a, i) => (
                    <Link key={a.id} to={`/blog/${a.slug || a.id}`} className="flex gap-3 group">
                      <span className="text-2xl font-bold text-muted-foreground/40 leading-none">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{a.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Eye className="h-3 w-3" /> {a.view_count} views
                        </p>
                      </div>
                    </Link>
                  ))}
                  {trendingArticles.length === 0 && (
                    <p className="text-sm text-muted-foreground">No trending articles yet.</p>
                  )}
                </div>
              </div>

              {/* Latest */}
              <div className="bg-card border rounded-xl p-5">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4 text-foreground">
                  <Clock className="h-5 w-5 text-primary" /> Latest
                </h3>
                <div className="space-y-3">
                  {latestArticles.map(a => (
                    <Link key={a.id} to={`/blog/${a.slug || a.id}`} className="block group">
                      <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{a.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{formatDate(a.published_at)}</p>
                    </Link>
                  ))}
                  {latestArticles.length === 0 && (
                    <p className="text-sm text-muted-foreground">No articles yet.</p>
                  )}
                </div>
              </div>

              {/* Newsletter Sidebar */}
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
                <h3 className="font-bold text-lg mb-2 text-foreground">Stay Updated</h3>
                <p className="text-sm text-muted-foreground mb-4">Weekly insights on brand licensing & IP.</p>
                <form onSubmit={handleNewsletterSignup} className="space-y-2">
                  <Input 
                    type="email" 
                    placeholder="your@email.com" 
                    value={newsletterEmail}
                    onChange={e => setNewsletterEmail(e.target.value)}
                  />
                  <Button type="submit" className="w-full" size="sm">Subscribe</Button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
