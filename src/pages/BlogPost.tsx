
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { 
  Heart, Share, ArrowLeft, 
  Facebook, Twitter, Linkedin, Copy, Check, Eye, Calendar, Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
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

  const { data: recentArticles } = useContentArticles({ status: 'published' });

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

  const relatedArticles = recentArticles
    ?.filter(a => a.id !== article?.id)
    .slice(0, 3) || [];

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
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
      <div className="min-h-screen flex flex-col">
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

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{article.title} | Incipit Global Magazine</title>
        <meta name="description" content={metaDescription} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        {article.featured_image_url && (
          <meta property="og:image" content={article.featured_image_url} />
        )}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={metaDescription} />
        {article.featured_image_url && (
          <meta name="twitter:image" content={article.featured_image_url} />
        )}
        <link rel="canonical" href={pageUrl} />
        {article.published_at && (
          <meta property="article:published_time" content={article.published_at} />
        )}
        {article.categories?.map((cat, i) => (
          <meta key={i} property="article:tag" content={cat} />
        ))}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: metaDescription,
            image: article.featured_image_url || undefined,
            datePublished: article.published_at,
            author: {
              "@type": "Person",
              name: article.author_name || "Editorial Team",
            },
            publisher: {
              "@type": "Organization",
              name: "Incipit Global Magazine",
            },
          })}
        </script>
      </Helmet>

      <Navbar />
      
      <main className="flex-grow pt-24">
        <article className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center text-sm text-muted-foreground mb-6">
            <Link to="/blog">
              <Button variant="ghost" size="sm" className="flex items-center gap-1 p-0 hover:bg-transparent">
                <ArrowLeft className="h-4 w-4" /> Back to Magazine
              </Button>
            </Link>
          </nav>
          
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

          {/* Article header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 flex-wrap mb-4">
              {article.categories?.map(cat => (
                <Badge key={cat} variant="secondary">{cat}</Badge>
              ))}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
            
            {article.summary && (
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{article.summary}</p>
            )}
            
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarFallback>{(article.author_name || "E")[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{article.author_name || "Editorial Team"}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Calendar className="h-3 w-3" /> {formatDate(article.published_at)}
                    <span>•</span>
                    <Eye className="h-3 w-3" /> {article.view_count} views
                  </p>
                </div>
              </div>
            </div>
          </header>
          
          {/* Article content */}
          <section
            className="prose prose-lg max-w-none mb-12 dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: article.content || '' }}
          />

          {/* Tags */}
          {article.tags?.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap mb-8">
              <Tag className="h-4 w-4 text-muted-foreground" />
              {article.tags.map(tag => (
                <span key={tag} className="text-sm bg-muted px-3 py-1 rounded-full">#{tag}</span>
              ))}
            </div>
          )}
          
          {/* Engagement bar */}
          <div className="border-t border-b py-4 my-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => { setLiked(!liked); setLikeCount(l => liked ? l - 1 : l + 1); }}
                className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
              >
                <Heart className={`h-5 w-5 ${liked ? 'fill-primary text-primary' : ''}`} />
                <span>{likeCount}</span>
              </button>
            </div>
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Share className="h-4 w-4" /> Share
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2">
                <div className="flex gap-2 p-1">
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2" asChild>
                    <a href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer">
                      <Facebook className="h-4 w-4 text-blue-600" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2" asChild>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4 text-blue-400" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2" asChild>
                    <a href={`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4 text-blue-700" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-9 w-9 p-2" onClick={copyToClipboard}>
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          
          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="mt-12 pt-8 border-t">
              <h3 className="text-2xl font-bold mb-6">More Articles</h3>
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
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <span>{formatDate(related.published_at)}</span>
                      </div>
                      <h4 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {related.title}
                      </h4>
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {related.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
