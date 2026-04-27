import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { Database } from '@/integrations/supabase/types';

type ContentStatus = Database['public']['Enums']['content_status'];

export interface ContentArticle {
  id: string;
  title: string;
  slug: string | null;
  content: string | null;
  summary: string | null;
  featured_image_url: string | null;
  author_id: string | null;
  author_name: string | null;
  source_id: string | null;
  original_url: string | null;
  categories: string[];
  tags: string[];
  status: ContentStatus;
  is_ai_generated: boolean;
  ai_prompt: string | null;
  published_at: string | null;
  scheduled_at: string | null;
  view_count: number;
  share_count: number;
  created_at: string;
  updated_at: string;
}

export interface ContentSource {
  id: string;
  name: string;
  url: string | null;
  source_type: 'rss' | 'api' | 'scraper' | 'manual' | 'ai_generated';
  categories: string[];
  is_active: boolean;
  scrape_frequency_hours: number | null;
  last_scraped_at: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface ScrapeJob {
  id: string;
  source_id: string | null;
  status: string;
  started_at: string | null;
  completed_at: string | null;
  articles_found: number;
  articles_saved: number;
  error_message: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export const useContentArticles = (filters?: {
  status?: string;
  category?: string;
  search?: string;
}) => {
  return useQuery({
    queryKey: ['content-articles', filters],
    queryFn: async () => {
      let query = supabase
        .from('content_articles')
        .select('*')
        .order('created_at', { ascending: false });

      if (filters?.status && filters.status !== 'all') {
        query = query.eq('status', filters.status as ContentStatus);
      }

      if (filters?.category && filters.category !== 'all') {
        query = query.contains('categories', [filters.category]);
      }

      if (filters?.search) {
        query = query.or(`title.ilike.%${filters.search}%,content.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as ContentArticle[];
    },
  });
};

export const useContentSources = () => {
  return useQuery({
    queryKey: ['content-sources'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('content_sources')
        .select('*')
        .order('name');

      if (error) throw error;
      return data as ContentSource[];
    },
  });
};

export const useScrapeJobs = () => {
  return useQuery({
    queryKey: ['scrape-jobs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('content_scrape_jobs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return data as ScrapeJob[];
    },
  });
};

export const useCreateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (article: Partial<ContentArticle> & { featured_image_url?: string | null }) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) throw new Error('Not authenticated');

      const insertData: Record<string, unknown> = {
        title: article.title || 'Untitled',
        content: article.content,
        summary: article.summary,
        categories: article.categories || [],
        tags: article.tags || [],
        status: article.status || 'draft',
        is_ai_generated: article.is_ai_generated || false,
        ai_prompt: article.ai_prompt,
        author_id: session.session.user.id,
        author_name: session.session.user.user_metadata?.first_name || 'Admin',
      };
      if (article.featured_image_url !== undefined) {
        insertData.featured_image_url = article.featured_image_url;
      }
      if (article.status === 'published') {
        insertData.published_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('content_articles')
        .insert(insertData as any)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      toast.success('Article created successfully!');
    },
    onError: (error) => {
      toast.error(`Failed to create article: ${error.message}`);
    },
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<ContentArticle> }) => {
      // Remove metadata from updates to avoid type issues
      const { metadata: _metadata, ...safeUpdates } = updates as { metadata?: unknown } & Omit<Partial<ContentArticle>, 'metadata'>;
      const { data, error } = await supabase
        .from('content_articles')
        .update({
          ...safeUpdates,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      toast.success('Article updated successfully!');
    },
    onError: (error) => {
      toast.error(`Failed to update article: ${error.message}`);
    },
  });
};

// Fields we track in field-level audit diffs for publish/unpublish/schedule actions
const TRACKED_DIFF_FIELDS = [
  'status',
  'published_at',
  'scheduled_at',
  'title',
  'slug',
  'summary',
  'featured_image_url',
  'categories',
  'tags',
] as const;

type TrackedField = typeof TRACKED_DIFF_FIELDS[number];

export type FieldDiff = Record<string, { before: unknown; after: unknown }>;

export function computeFieldDiff(
  before: Record<string, unknown> | null | undefined,
  after: Record<string, unknown> | null | undefined,
  fields: readonly string[] = TRACKED_DIFF_FIELDS,
): FieldDiff {
  const diff: FieldDiff = {};
  if (!before && !after) return diff;
  for (const f of fields) {
    const a = before?.[f] ?? null;
    const b = after?.[f] ?? null;
    // Stable comparison covers arrays/objects (categories/tags)
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      diff[f] = { before: a, after: b };
    }
  }
  return diff;
}

async function logArticleAudit(params: {
  articleId: string;
  action:
    | 'scheduled'
    | 'published'
    | 'unpublished'
    | 'rescheduled'
    | 'reverted_to_draft';
  previousStatus?: string | null;
  newStatus?: string | null;
  effectivePublishedAt?: string | null;
  scheduledAt?: string | null;
  notes?: string | null;
  diff?: FieldDiff;
}) {
  try {
    const metadata: Record<string, unknown> = {};
    if (params.diff && Object.keys(params.diff).length > 0) {
      metadata.diff = params.diff;
      metadata.changed_fields = Object.keys(params.diff);
    }
    await (supabase as any).rpc('log_article_audit', {
      p_article_id: params.articleId,
      p_action: params.action,
      p_previous_status: params.previousStatus ?? null,
      p_new_status: params.newStatus ?? null,
      p_effective_published_at: params.effectivePublishedAt ?? null,
      p_scheduled_at: params.scheduledAt ?? null,
      p_notes: params.notes ?? null,
      p_metadata: metadata,
    });
  } catch (e) {
    console.warn('Audit log write failed (non-fatal):', e);
  }
}

export const usePublishArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      // Capture full previous row for the audit diff
      const { data: prev } = await supabase
        .from('content_articles')
        .select('*')
        .eq('id', id)
        .single();

      const publishedAt = new Date().toISOString();
      const { data, error } = await supabase
        .from('content_articles')
        .update({
          status: 'published' as const,
          published_at: publishedAt,
          updated_at: publishedAt,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      const diff = computeFieldDiff(
        prev as Record<string, unknown> | null,
        data as Record<string, unknown> | null,
      );

      await logArticleAudit({
        articleId: id,
        action: 'published',
        previousStatus: (prev as any)?.status ?? null,
        newStatus: 'published',
        effectivePublishedAt: publishedAt,
        diff,
      });

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      queryClient.invalidateQueries({ queryKey: ['article-audit-log'] });
      toast.success('Article published successfully!');
    },
    onError: (error) => {
      toast.error(`Failed to publish article: ${error.message}`);
    },
  });
};

export const useScheduleArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, scheduledAt }: { id: string; scheduledAt: string }) => {
      const { data: prev } = await supabase
        .from('content_articles')
        .select('*')
        .eq('id', id)
        .single();

      const { data, error } = await supabase
        .from('content_articles')
        .update({
          status: 'scheduled' as const,
          scheduled_at: scheduledAt,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;

      const diff = computeFieldDiff(
        prev as Record<string, unknown> | null,
        data as Record<string, unknown> | null,
      );

      await logArticleAudit({
        articleId: id,
        action: (prev as any)?.status === 'scheduled' ? 'rescheduled' : 'scheduled',
        previousStatus: (prev as any)?.status ?? null,
        newStatus: 'scheduled',
        scheduledAt,
        diff,
      });

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      queryClient.invalidateQueries({ queryKey: ['article-audit-log'] });
      toast.success('Article scheduled.');
    },
    onError: (error) => toast.error(`Failed to schedule: ${error.message}`),
  });
};

export const useUnpublishArticle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, toDraft = true }: { id: string; toDraft?: boolean }) => {
      const { data: prev } = await supabase
        .from('content_articles')
        .select('*')
        .eq('id', id)
        .single();

      const newStatus = toDraft ? 'draft' : 'archived';
      const { data, error } = await supabase
        .from('content_articles')
        .update({
          status: newStatus as any,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;

      const diff = computeFieldDiff(
        prev as Record<string, unknown> | null,
        data as Record<string, unknown> | null,
      );

      await logArticleAudit({
        articleId: id,
        action: toDraft ? 'reverted_to_draft' : 'unpublished',
        previousStatus: (prev as any)?.status ?? null,
        newStatus,
        effectivePublishedAt: (prev as any)?.published_at ?? null,
        diff,
      });

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      queryClient.invalidateQueries({ queryKey: ['article-audit-log'] });
      toast.success('Article unpublished.');
    },
    onError: (error) => toast.error(`Failed to unpublish: ${error.message}`),
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('content_articles')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      toast.success('Article deleted successfully!');
    },
    onError: (error) => {
      toast.error(`Failed to delete article: ${error.message}`);
    },
  });
};

export const useCreateSource = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (source: Partial<ContentSource>) => {
      const { data, error } = await supabase
        .from('content_sources')
        .insert({
          name: source.name || 'New Source',
          url: source.url,
          source_type: source.source_type || 'rss',
          categories: source.categories || [],
          is_active: source.is_active ?? true,
          scrape_frequency_hours: source.scrape_frequency_hours || 24,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-sources'] });
      toast.success('Source created successfully!');
    },
    onError: (error) => {
      toast.error(`Failed to create source: ${error.message}`);
    },
  });
};

export const useTriggerScrape = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sourceId?: string) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) throw new Error('Not authenticated');

      const response = await supabase.functions.invoke('content-scraper', {
        body: { source_id: sourceId },
      });

      if (response.error) throw response.error;
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scrape-jobs'] });
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
      toast.success('Scraping started!');
    },
    onError: (error) => {
      toast.error(`Scraping failed: ${error.message}`);
    },
  });
};

export const useGenerateAIArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { prompt: string; category?: string; title?: string }) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) throw new Error('Not authenticated');

      const response = await supabase.functions.invoke('content-ai-generator', {
        body: params,
      });

      if (response.error) throw response.error;
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-articles'] });
    },
    onError: (error) => {
      toast.error(`AI generation failed: ${error.message}`);
    },
  });
};

export const useContentStats = () => {
  return useQuery({
    queryKey: ['content-stats'],
    queryFn: async () => {
      const { data: articles, error } = await supabase
        .from('content_articles')
        .select('status, view_count, share_count, created_at');

      if (error) throw error;

      const today = new Date().toISOString().split('T')[0];
      const stats = {
        totalArticles: articles?.length || 0,
        publishedToday: articles?.filter(a => 
          a.status === 'published' && 
          a.created_at.startsWith(today)
        ).length || 0,
        totalViews: articles?.reduce((sum, a) => sum + (a.view_count || 0), 0) || 0,
        avgEngagement: articles?.length 
          ? (articles.reduce((sum, a) => sum + (a.share_count || 0), 0) / articles.length * 100).toFixed(1)
          : '0',
      };

      return stats;
    },
  });
};

// Real-time subscription for content updates
export const useContentRealtime = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel('content-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'content_articles',
        },
        () => {
          queryClient.invalidateQueries({ queryKey: ['content-articles'] });
          queryClient.invalidateQueries({ queryKey: ['content-stats'] });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);
};
