import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { DOMParser } from "https://deno.land/x/deno_dom@v0.1.38/deno-dom-wasm.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ScrapeRequest {
  source_id?: string;
}

interface ScrapedArticle {
  title: string;
  content: string;
  summary: string;
  original_url: string;
  tags: string[];
  featured_image_url?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { source_id } = (await req.json()) as ScrapeRequest;

    let sourcesQuery = supabase
      .from("content_sources")
      .select("*")
      .eq("is_active", true);

    if (source_id) {
      sourcesQuery = sourcesQuery.eq("id", source_id);
    }

    const { data: sources, error: sourcesError } = await sourcesQuery;
    if (sourcesError) throw sourcesError;

    const results = [];

    for (const source of sources || []) {
      const { data: job, error: jobError } = await supabase
        .from("content_scrape_jobs")
        .insert({
          source_id: source.id,
          status: "running",
          started_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (jobError) {
        console.error("Failed to create job:", jobError);
        continue;
      }

      try {
        let scrapedArticles: ScrapedArticle[] = [];

        if (source.source_type === "rss" && source.url) {
          scrapedArticles = await scrapeRSS(source.url, source.name);
        } else if (source.source_type === "scraper" && source.url) {
          scrapedArticles = await scrapeHTML(source.url, source.name);
        } else {
          // Fallback: try RSS first, then HTML
          if (source.url) {
            try {
              scrapedArticles = await scrapeRSS(source.url, source.name);
            } catch {
              scrapedArticles = await scrapeHTML(source.url, source.name);
            }
          }
        }

        let articlesSaved = 0;
        for (const article of scrapedArticles) {
          const { data: existing } = await supabase
            .from("content_articles")
            .select("id")
            .eq("original_url", article.original_url)
            .single();

          if (!existing) {
            const slug = article.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
              .substring(0, 80);

            const { error: insertError } = await supabase
              .from("content_articles")
              .insert({
                title: article.title,
                content: article.content,
                summary: article.summary,
                slug,
                source_id: source.id,
                original_url: article.original_url,
                categories: source.categories || [],
                tags: article.tags || [],
                featured_image_url: article.featured_image_url || null,
                status: "draft",
                is_ai_generated: false,
                author_name: source.name,
              });

            if (!insertError) articlesSaved++;
          }
        }

        await supabase
          .from("content_scrape_jobs")
          .update({
            status: "completed",
            completed_at: new Date().toISOString(),
            articles_found: scrapedArticles.length,
            articles_saved: articlesSaved,
          })
          .eq("id", job.id);

        await supabase
          .from("content_sources")
          .update({ last_scraped_at: new Date().toISOString() })
          .eq("id", source.id);

        results.push({
          source: source.name,
          articlesFound: scrapedArticles.length,
          articlesSaved,
          status: "completed",
        });
      } catch (scrapeError) {
        console.error(`Scrape error for ${source.name}:`, scrapeError);
        await supabase
          .from("content_scrape_jobs")
          .update({
            status: "failed",
            completed_at: new Date().toISOString(),
            error_message: String(scrapeError),
          })
          .eq("id", job.id);

        results.push({
          source: source.name,
          status: "failed",
          error: String(scrapeError),
        });
      }
    }

    return new Response(
      JSON.stringify({ success: true, results }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Scrape error:", error);
    return new Response(
      JSON.stringify({ success: false, error: String(error) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

// Parse RSS/Atom feeds
async function scrapeRSS(url: string, sourceName: string): Promise<ScrapedArticle[]> {
  const response = await fetch(url, {
    headers: { "User-Agent": "IncipitBot/1.0 (content aggregator)" },
  });
  if (!response.ok) throw new Error(`RSS fetch failed: ${response.status}`);

  const xml = await response.text();
  const doc = new DOMParser().parseFromString(xml, "text/html");
  if (!doc) throw new Error("Failed to parse RSS XML");

  const articles: ScrapedArticle[] = [];

  // Try RSS 2.0 <item> elements
  const items = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const itemXml of items.slice(0, 10)) {
    const title = extractTag(itemXml, "title");
    const link = extractTag(itemXml, "link") || extractTag(itemXml, "guid");
    const description = extractTag(itemXml, "description") || extractTag(itemXml, "content:encoded") || "";
    const mediaContent = itemXml.match(/url="(https?:\/\/[^"]+\.(jpg|jpeg|png|webp)[^"]*)"/i);

    if (title && link) {
      const cleanContent = stripHtml(description);
      articles.push({
        title: stripHtml(title).substring(0, 255),
        content: cleanContent || `Read the full article at ${link}`,
        summary: cleanContent.substring(0, 200) + (cleanContent.length > 200 ? "..." : ""),
        original_url: link,
        tags: extractRSSTags(itemXml),
        featured_image_url: mediaContent?.[1] || extractImgSrc(description),
      });
    }
  }

  // Try Atom <entry> elements if no items found
  if (articles.length === 0) {
    const entries = xml.match(/<entry[\s\S]*?<\/entry>/gi) || [];
    for (const entryXml of entries.slice(0, 10)) {
      const title = extractTag(entryXml, "title");
      const link = entryXml.match(/<link[^>]*href="([^"]+)"/)?.[1] || extractTag(entryXml, "link");
      const summary = extractTag(entryXml, "summary") || extractTag(entryXml, "content") || "";

      if (title && link) {
        const cleanContent = stripHtml(summary);
        articles.push({
          title: stripHtml(title).substring(0, 255),
          content: cleanContent || `Read the full article at ${link}`,
          summary: cleanContent.substring(0, 200) + (cleanContent.length > 200 ? "..." : ""),
          original_url: link,
          tags: [],
        });
      }
    }
  }

  return articles;
}

// Scrape HTML pages for article links and content
async function scrapeHTML(url: string, sourceName: string): Promise<ScrapedArticle[]> {
  const response = await fetch(url, {
    headers: { "User-Agent": "IncipitBot/1.0 (content aggregator)" },
  });
  if (!response.ok) throw new Error(`HTML fetch failed: ${response.status}`);

  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  if (!doc) throw new Error("Failed to parse HTML");

  const articles: ScrapedArticle[] = [];
  const baseUrl = new URL(url);

  // Look for article-like elements
  const articleElements = doc.querySelectorAll("article, .post, .article, .entry, [class*='article'], [class*='post-item']");

  for (const node of Array.from(articleElements).slice(0, 10)) {
    const el = node as unknown as Element;
    const titleEl = el.querySelector("h1, h2, h3, .title, [class*='title']");
    const linkEl = el.querySelector("a[href]");
    const summaryEl = el.querySelector("p, .excerpt, .summary, [class*='excerpt']");
    const imgEl = el.querySelector("img[src]");

    const title = titleEl?.textContent?.trim();
    let href = linkEl?.getAttribute("href");
    if (href && !href.startsWith("http")) {
      href = new URL(href, baseUrl.origin).toString();
    }

    if (title && href) {
      articles.push({
        title: title.substring(0, 255),
        content: summaryEl?.textContent?.trim() || `Read the full article at ${href}`,
        summary: (summaryEl?.textContent?.trim() || "").substring(0, 200),
        original_url: href,
        tags: [],
        featured_image_url: imgEl?.getAttribute("src") || undefined,
      });
    }
  }

  // Fallback: look for heading + link combos
  if (articles.length === 0) {
    const headings = doc.querySelectorAll("h2 a, h3 a");
    for (const node of Array.from(headings).slice(0, 10)) {
      const h = node as unknown as Element;
      const title = h.textContent?.trim();
      let href = h.getAttribute("href");
      if (href && !href.startsWith("http")) {
        href = new URL(href, baseUrl.origin).toString();
      }
      if (title && href) {
        articles.push({
          title: title.substring(0, 255),
          content: `Read the full article at ${href}`,
          summary: "",
          original_url: href,
          tags: [],
        });
      }
    }
  }

  return articles;
}

function extractTag(xml: string, tag: string): string | null {
  // Handle CDATA
  const cdataMatch = xml.match(new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`, "i"));
  if (cdataMatch) return cdataMatch[1].trim();
  
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? match[1].trim() : null;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractRSSTags(xml: string): string[] {
  const tags: string[] = [];
  const categoryMatches = xml.matchAll(/<category[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/gi);
  for (const m of categoryMatches) {
    const tag = stripHtml(m[1]).trim().toLowerCase();
    if (tag && tag.length < 50) tags.push(tag);
  }
  return tags.slice(0, 10);
}

function extractImgSrc(html: string): string | undefined {
  const match = html.match(/<img[^>]+src="(https?:\/\/[^"]+)"/i);
  return match?.[1];
}
