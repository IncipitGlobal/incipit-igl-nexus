
import React, { useState, useEffect, useRef } from "react";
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
  const [isSubscribing, setIsSubscribing] = useState(false);
  const viewTracked = useRef(false);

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

  // Track page view (atomic increment via RPC)
  useEffect(() => {
    if (article && !viewTracked.current) {
      viewTracked.current = true;

      if (!sessionStorage.getItem('session_id')) {
        sessionStorage.setItem('session_id', crypto.randomUUID());
      }
      const sessionId = sessionStorage.getItem('session_id')!;

      // Atomic view counter
      supabase.rpc('increment_article_view', { p_article_id: article.id }).then(({ error }) => {
        if (error) console.warn('view increment failed', error);
      });

      // Analytics event log
      supabase.from('content_analytics').insert({
        article_id: article.id,
        event_type: 'view',
        device_type: /Mobi/.test(navigator.userAgent) ? 'mobile' : 'desktop',
        referrer: document.referrer || null,
        session_id: sessionId,
      }).then(({ error }) => {
        if (error) console.warn('analytics insert failed', error);
      });
    }
  }, [article]);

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

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribing(true);
    try {
      const { error } = await supabase.from('newsletter_subscribers').insert({
        email: newsletterEmail,
        source: 'blog_post',
      });
      if (error) {
        if (error.code === '23505') {
          toast({ title: "Already subscribed!", description: "This email is already on our mailing list." });
        } else {
          throw error;
        }
      } else {
        toast({ title: "Subscribed!", description: "You've been added to our newsletter." });
      }
      setNewsletterEmail("");
    } catch (err) {
      toast({ title: "Error", description: "Failed to subscribe. Please try again.", variant: "destructive" });
    } finally {
      setIsSubscribing(false);
    }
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
    let html = content
      .replace(/### (.*?)(\n|$)/g, '<h3 class="text-xl font-bold mt-8 mb-3 text-foreground">$1</h3>')
      .replace(/## (.*?)(\n|$)/g, '<h2 class="text-2xl font-bold mt-10 mb-4 text-foreground">$1</h2>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\* \*\*(.*?)\*\*/g, '<li class="ml-4 mb-2"><strong>$1</strong>')
      .replace(/^\* (.*?)$/gm, '<li class="ml-4 mb-2">$1</li>');
    
    html = html.replace(/((?:<li[^>]*>.*?<\/li>\s*)+)/g, '<ul class="list-disc pl-6 my-4 space-y-1">$1</ul>');
    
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
  const keywords = [...(article.categories || []), ...(article.tags || [])].join(', ');

  // Ensure OG/Twitter images are absolute HTTPS URLs (social crawlers reject relative paths/data URIs).
  // Fallback to a branded HTTPS image with known 1200x630 dimensions when the article image is
  // missing, non-HTTPS (data URI, http://, relative path), or lacks dimension metadata required
  // for Facebook/X large-card rendering.
  const siteOrigin = "https://incipit-igl-nexus.lovable.app";
  const FALLBACK_OG = {
    url: `${siteOrigin}/og-default.jpg`,
    width: 1200,
    height: 630,
    mime: "image/jpeg",
  };
  const rawImage = (article as any).featured_image_url as string | undefined;
  const rawWidth = (article as any).image_width as number | undefined;
  const rawHeight = (article as any).image_height as number | undefined;
  const rawMime = (article as any).image_mime_type as string | undefined;
  const articleImageValid = !!rawImage && /^https:\/\//i.test(rawImage) && !!rawWidth && !!rawHeight;
  const ogImage = articleImageValid ? rawImage! : FALLBACK_OG.url;
  const ogImageWidth = articleImageValid ? rawWidth! : FALLBACK_OG.width;
  const ogImageHeight = articleImageValid ? rawHeight! : FALLBACK_OG.height;
  const ogImageMime = articleImageValid ? (rawMime || "image/jpeg") : FALLBACK_OG.mime;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Helmet>
        <title>{article.title} | Incipit Global Magazine</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={article.author_name || "Incipit Global Magazine"} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        
        {/* Open Graph */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content="Incipit Global Magazine" />
        <meta property="og:locale" content="en_US" />
        {ogImage && <meta property="og:image" content={ogImage} />}
        {ogImage && <meta property="og:image:secure_url" content={ogImage} />}
        {ogImage && <meta property="og:image:alt" content={article.title} />}
        {ogImage && ogImageMime && <meta property="og:image:type" content={ogImageMime} />}
        {ogImage && ogImageWidth && <meta property="og:image:width" content={String(ogImageWidth)} />}
        {ogImage && ogImageHeight && <meta property="og:image:height" content={String(ogImageHeight)} />}
        {article.published_at && <meta property="article:published_time" content={article.published_at} />}
        {article.updated_at && <meta property="article:modified_time" content={article.updated_at} />}
        {article.categories?.map(cat => <meta key={cat} property="article:section" content={cat} />)}
        {article.tags?.map(tag => <meta key={tag} property="article:tag" content={tag} />)}
        
        {/* Twitter Card */}
        <meta name="twitter:card" content={ogImage ? "summary_large_image" : "summary"} />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={metaDescription} />
        {ogImage && <meta name="twitter:image" content={ogImage} />}
        {ogImage && <meta name="twitter:image:alt" content={article.title} />}
        
        <link rel="canonical" href={pageUrl} />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: metaDescription,
            image: ogImage
              ? (ogImageWidth && ogImageHeight
                  ? [{ "@type": "ImageObject", url: ogImage, width: ogImageWidth, height: ogImageHeight }]
                  : [ogImage])
              : undefined,
            datePublished: article.published_at,
            dateModified: article.updated_at,
            author: {
              "@type": "Organization",
              name: article.author_name || "Incipit Global Magazine",
              url: "https://incipit-igl-nexus.lovable.app",
            },
            publisher: {
              "@type": "Organization",
              name: "Incipit Global Magazine",
              url: "https://incipit-igl-nexus.lovable.app",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": pageUrl,
            },
            keywords: keywords,
            articleSection: article.categories?.[0],
            wordCount: article.content?.split(' ').length || 0,
          })}
        </script>

        {/* BreadcrumbList JSON-LD */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://incipit-igl-nexus.lovable.app" },
              { "@type": "ListItem", position: 2, name: "Magazine", item: "https://incipit-igl-nexus.lovable.app/blog" },
              { "@type": "ListItem", position: 3, name: article.title },
            ],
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
              <nav className="flex items-center text-sm text-muted-foreground mb-6" aria-label="Breadcrumb">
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
                        <a href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
                          <Facebook className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" asChild>
                        <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
                          <Twitter className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" asChild>
                        <a href={`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-full h-9 w-9" onClick={copyToClipboard} aria-label="Copy link">
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Hero image */}
              {article.featured_image_url && (
                <figure className="rounded-xl overflow-hidden mb-8">
                  <img
                    src={article.featured_image_url}
                    alt={`Hero image for: ${article.title}`}
                    className="w-full object-cover max-h-[500px]"
                    loading="eager"
                  />
                  <figcaption className="sr-only">{article.title}</figcaption>
                </figure>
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
                    aria-label={liked ? "Unlike article" : "Like article"}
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
                    required
                    aria-label="Newsletter email"
                  />
                  <Button type="submit" disabled={isSubscribing}>
                    {isSubscribing ? "Subscribing..." : "Subscribe"}
                  </Button>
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
                            src={related.featured_image_url || "/placeholder.svg"}
                            alt={`Related article: ${related.title}`}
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
                          <Eye className="h-3 w-3" /> {a.view_count}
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
                    <Link key={a.id} to={`/blog/${a.slug || a.id}`} className="flex items-start gap-3 group">
                      {a.featured_image_url && (
                        <img src={a.featured_image_url} alt={a.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" loading="lazy" />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">{a.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{formatDate(a.published_at)}</p>
                      </div>
                    </Link>
                  ))}
                  {latestArticles.length === 0 && (
                    <p className="text-sm text-muted-foreground">No articles yet.</p>
                  )}
                </div>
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
