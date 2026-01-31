import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ScrapeRequest {
  source_id?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { source_id } = (await req.json()) as ScrapeRequest;

    // Get active sources to scrape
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
      // Create a scrape job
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
        // Simulate scraping - in production, you'd fetch actual RSS/API data
        const scrapedArticles = await simulateScrape(source);

        let articlesSaved = 0;
        for (const article of scrapedArticles) {
          // Check if article already exists by original_url
          const { data: existing } = await supabase
            .from("content_articles")
            .select("id")
            .eq("original_url", article.original_url)
            .single();

          if (!existing) {
            const { error: insertError } = await supabase
              .from("content_articles")
              .insert({
                title: article.title,
                content: article.content,
                summary: article.summary,
                source_id: source.id,
                original_url: article.original_url,
                categories: source.categories || [],
                tags: article.tags || [],
                status: "draft",
                is_ai_generated: false,
                author_name: source.name,
              });

            if (!insertError) {
              articlesSaved++;
            }
          }
        }

        // Update job as completed
        await supabase
          .from("content_scrape_jobs")
          .update({
            status: "completed",
            completed_at: new Date().toISOString(),
            articles_found: scrapedArticles.length,
            articles_saved: articlesSaved,
          })
          .eq("id", job.id);

        // Update source last_scraped_at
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
        // Update job as failed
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

// Simulates scraping - returns sample licensing industry articles
async function simulateScrape(source: { name: string; categories?: string[] }) {
  const sampleArticles = [
    {
      title: "Major Entertainment Studio Expands Licensing Portfolio to Asia-Pacific",
      content: `A leading entertainment studio has announced a significant expansion of its licensing portfolio across the Asia-Pacific region. The move, valued at over $200 million, includes partnerships with major retailers and manufacturers in Japan, South Korea, and Australia.

The deal encompasses character merchandise, apparel, and consumer products across multiple franchises. Industry analysts predict this could reshape the competitive landscape in the region's licensing sector.

Key highlights of the deal include:
- Exclusive retail partnerships in 15 countries
- New manufacturing agreements with sustainable production facilities
- Digital licensing extensions for gaming and metaverse platforms`,
      summary: "Entertainment studio announces $200M licensing expansion across Asia-Pacific markets.",
      original_url: `https://example.com/news/${Date.now()}-asia-expansion`,
      tags: ["entertainment", "licensing", "asia-pacific", "retail"],
    },
    {
      title: "Sports Licensing Revenue Hits Record Highs in Q4 2026",
      content: `The global sports licensing industry has reported record-breaking revenue figures for Q4 2026, with total market value exceeding $45 billion. The surge is attributed to increased demand for authentic merchandise and the growing popularity of esports licensing.

Major sports leagues have seen double-digit growth in licensing revenue, with the NBA, NFL, and Premier League leading the charge. The rise of digital collectibles and NFT-based licensing has also contributed significantly to the industry's growth.

Key trends driving the market:
- Sustainable merchandise initiatives gaining traction
- Direct-to-consumer licensing models showing strong results
- Cross-border e-commerce enabling global fan engagement`,
      summary: "Global sports licensing market reaches $45B in Q4 2026, driven by merchandise demand and digital innovations.",
      original_url: `https://example.com/news/${Date.now()}-sports-licensing`,
      tags: ["sports", "licensing", "revenue", "esports"],
    },
    {
      title: "Fashion Brands Turn to AI for Licensing Strategy Optimization",
      content: `Leading fashion brands are increasingly adopting artificial intelligence to optimize their licensing strategies and identify new partnership opportunities. A new industry report reveals that AI-driven licensing decisions have improved ROI by an average of 35%.

The technology enables brands to analyze market trends, consumer preferences, and competitor activities in real-time, allowing for more agile and data-driven licensing decisions.

Applications of AI in fashion licensing:
- Predictive analytics for trend forecasting
- Automated partner matching and vetting
- Dynamic royalty pricing based on market conditions
- Real-time brand monitoring and protection`,
      summary: "AI adoption in fashion licensing improves ROI by 35%, enabling data-driven partnership decisions.",
      original_url: `https://example.com/news/${Date.now()}-ai-fashion`,
      tags: ["fashion", "AI", "technology", "innovation"],
    },
  ];

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return sampleArticles;
}
