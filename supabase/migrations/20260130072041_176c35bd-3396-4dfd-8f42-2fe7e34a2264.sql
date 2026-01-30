-- Create enum for content status
CREATE TYPE public.content_status AS ENUM ('draft', 'pending_review', 'published', 'archived', 'rejected');

-- Create enum for content source type
CREATE TYPE public.content_source_type AS ENUM ('rss', 'api', 'scraper', 'manual', 'ai_generated');

-- Create content_sources table for managing news/content sources
CREATE TABLE public.content_sources (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    source_type content_source_type NOT NULL DEFAULT 'rss',
    url TEXT,
    categories TEXT[] DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    scrape_frequency_hours INTEGER DEFAULT 24,
    last_scraped_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create content_articles table for storing articles
CREATE TABLE public.content_articles (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    source_id UUID REFERENCES public.content_sources(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE,
    summary TEXT,
    content TEXT,
    featured_image_url TEXT,
    author_name TEXT,
    author_id UUID,
    categories TEXT[] DEFAULT '{}',
    tags TEXT[] DEFAULT '{}',
    status content_status NOT NULL DEFAULT 'draft',
    is_ai_generated BOOLEAN DEFAULT false,
    ai_prompt TEXT,
    original_url TEXT,
    published_at TIMESTAMP WITH TIME ZONE,
    view_count INTEGER DEFAULT 0,
    share_count INTEGER DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create content_scrape_jobs table for tracking scraping jobs
CREATE TABLE public.content_scrape_jobs (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    source_id UUID REFERENCES public.content_sources(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'pending',
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    articles_found INTEGER DEFAULT 0,
    articles_saved INTEGER DEFAULT 0,
    error_message TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create content_analytics table for tracking article performance
CREATE TABLE public.content_analytics (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    article_id UUID REFERENCES public.content_articles(id) ON DELETE CASCADE NOT NULL,
    event_type TEXT NOT NULL,
    user_id UUID,
    session_id TEXT,
    referrer TEXT,
    device_type TEXT,
    country TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX idx_content_articles_status ON public.content_articles(status);
CREATE INDEX idx_content_articles_categories ON public.content_articles USING GIN(categories);
CREATE INDEX idx_content_articles_published_at ON public.content_articles(published_at DESC);
CREATE INDEX idx_content_articles_slug ON public.content_articles(slug);
CREATE INDEX idx_content_analytics_article_id ON public.content_analytics(article_id);
CREATE INDEX idx_content_analytics_created_at ON public.content_analytics(created_at);
CREATE INDEX idx_content_scrape_jobs_source_id ON public.content_scrape_jobs(source_id);

-- Enable RLS on all tables
ALTER TABLE public.content_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_scrape_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_analytics ENABLE ROW LEVEL SECURITY;

-- Policies for content_sources (admin only for write, public for read)
CREATE POLICY "Anyone can view active content sources"
ON public.content_sources
FOR SELECT
USING (is_active = true);

CREATE POLICY "Admins can manage content sources"
ON public.content_sources
FOR ALL
USING (has_role(auth.uid(), 'admin'));

-- Policies for content_articles
CREATE POLICY "Anyone can view published articles"
ON public.content_articles
FOR SELECT
USING (status = 'published');

CREATE POLICY "Admins can manage all articles"
ON public.content_articles
FOR ALL
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Authors can view their own articles"
ON public.content_articles
FOR SELECT
USING (author_id = auth.uid());

CREATE POLICY "Authors can update their own draft articles"
ON public.content_articles
FOR UPDATE
USING (author_id = auth.uid() AND status = 'draft');

-- Policies for content_scrape_jobs (admin only)
CREATE POLICY "Admins can manage scrape jobs"
ON public.content_scrape_jobs
FOR ALL
USING (has_role(auth.uid(), 'admin'));

-- Policies for content_analytics
CREATE POLICY "Admins can view all analytics"
ON public.content_analytics
FOR SELECT
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can insert analytics events"
ON public.content_analytics
FOR INSERT
WITH CHECK (true);

-- Add triggers for updated_at
CREATE TRIGGER update_content_sources_updated_at
BEFORE UPDATE ON public.content_sources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_content_articles_updated_at
BEFORE UPDATE ON public.content_articles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for content_articles
ALTER PUBLICATION supabase_realtime ADD TABLE public.content_articles;