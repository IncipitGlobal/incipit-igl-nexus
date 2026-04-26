import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  Search, Globe, Newspaper, Sparkles, FileText, Eye, Send, BarChart3,
  TrendingUp, RefreshCw, Clock, Edit3, Trash2, Share2, Zap, Brain, Target,
  Download, Users, Calendar, Image
} from 'lucide-react';
import { toast } from 'sonner';
import {
  useContentArticles, useContentSources, useScrapeJobs, useContentStats,
  usePublishArticle, useDeleteArticle, useCreateArticle, useCreateSource,
  useTriggerScrape, useGenerateAIArticle, useContentRealtime, useUpdateArticle,
  ContentArticle,
} from '@/hooks/useContentMagazine';
import { ArticleEditorModal } from '@/components/admin/ArticleEditorModal';
import { supabase } from '@/integrations/supabase/client';

const categories = [
  'Licensing', 'Co-Branding', 'Live Events', 'Fashion', 
  'Sports', 'Publishing', 'Celebrities', 'Gaming', 
  'Tourism', 'Tech', 'Toys', 'Entertainment'
];

const AdminContentMagazine: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'worldwide' | 'local'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [draftContent, setDraftContent] = useState({
    title: '',
    body: '',
    summary: '',
    category: '',
    tags: '',
    prompt: '',
    featured_image_url: '',
    scheduled_at: '',
  });
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingExcerpt, setIsGeneratingExcerpt] = useState(false);
  const [previewContent, setPreviewContent] = useState<ContentArticle | null>(null);
  const [editingArticle, setEditingArticle] = useState<ContentArticle | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [showAddSource, setShowAddSource] = useState(false);
  const [newSource, setNewSource] = useState({
    name: '',
    url: '',
    source_type: 'rss' as 'rss' | 'api' | 'scraper',
    categories: [] as string[],
  });

  // Hooks
  const { data: articles = [], isLoading: articlesLoading, refetch: refetchArticles } = useContentArticles({
    status: selectedStatus,
    category: selectedCategory,
    search: searchQuery,
  });
  const { data: stats } = useContentStats();
  const publishArticle = usePublishArticle();
  const deleteArticle = useDeleteArticle();
  const createArticle = useCreateArticle();
  const triggerScrape = useTriggerScrape();
  const generateAI = useGenerateAIArticle();
  const { data: sources = [], isLoading: sourcesLoading, refetch: refetchSources } = useContentSources();
  const { data: scrapeJobs = [] } = useScrapeJobs();
  const createSource = useCreateSource();
  const updateArticle = useUpdateArticle();

  useContentRealtime();

  const handleSearch = async () => {
    toast.info('Searching for licensing content...');
    refetchArticles();
    toast.success(`Found ${articles.length} articles`);
  };

  const handleScrape = async () => {
    if (sources.length === 0) {
      toast.error('No content sources configured. Add sources first!');
      return;
    }
    toast.info(`Scraping ${sources.filter(s => s.is_active).length} active sources...`);
    try {
      await triggerScrape.mutateAsync(undefined);
      refetchArticles();
    } catch (error) {}
  };

  const handleScrapeSource = async (sourceId: string) => {
    const source = sources.find(s => s.id === sourceId);
    toast.info(`Scraping ${source?.name || 'source'}...`);
    try {
      await triggerScrape.mutateAsync(sourceId);
      refetchArticles();
    } catch (error) {}
  };

  const handleAddSource = async () => {
    if (!newSource.name || !newSource.url) {
      toast.error('Please provide source name and URL');
      return;
    }
    try {
      await createSource.mutateAsync({
        name: newSource.name,
        url: newSource.url,
        source_type: newSource.source_type,
        categories: newSource.categories,
        is_active: true,
      });
      setNewSource({ name: '', url: '', source_type: 'rss', categories: [] });
      setShowAddSource(false);
      refetchSources();
    } catch (error) {}
  };

  const getSourceTypeIcon = (type: string) => {
    switch (type) {
      case 'rss': return <Globe className="h-4 w-4 text-orange-500" />;
      case 'api': return <Zap className="h-4 w-4 text-blue-500" />;
      case 'scraper': return <Target className="h-4 w-4 text-green-500" />;
      default: return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  const handleAIGenerate = async () => {
    if (!draftContent.prompt && !draftContent.title) {
      toast.error('Please provide a prompt or title for AI generation');
      return;
    }

    toast.info('AI is generating content...');
    try {
      const result = await generateAI.mutateAsync({
        prompt: draftContent.prompt || `Write an article about: ${draftContent.title}`,
        category: draftContent.category || undefined,
        title: draftContent.title || undefined,
      });
      
      if (result.article) {
        setDraftContent(prev => ({
          ...prev,
          title: result.article.title || prev.title,
          body: result.article.content || '',
          summary: result.article.summary || '',
        }));
        toast.success('AI content generated! Now generate a hero image and review before publishing.');
      }
    } catch (error) {}
  };

  const handleGenerateHeroImage = async () => {
    if (!draftContent.title) {
      toast.error('Generate content first or add a title');
      return;
    }
    setIsGeneratingImage(true);
    try {
      const response = await supabase.functions.invoke('content-ai-generator', {
        body: {
          prompt: `Generate a hero image for: "${draftContent.title}"`,
          generateImage: true,
          title: draftContent.title,
          category: draftContent.category || undefined,
        },
      });
      if (response.error) throw response.error;
      if (response.data?.imageUrl) {
        setDraftContent(prev => ({ ...prev, featured_image_url: response.data.imageUrl }));
        toast.success('Hero image generated!');
      } else {
        toast.warning('Image generation returned no result. Try again or add a URL manually.');
      }
    } catch (error) {
      toast.error('Failed to generate hero image');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleGenerateExcerpt = async () => {
    if (!draftContent.body) {
      toast.error('Generate content first');
      return;
    }
    setIsGeneratingExcerpt(true);
    try {
      const response = await supabase.functions.invoke('content-ai-generator', {
        body: {
          prompt: `Generate a brief 1-2 sentence summary/excerpt for this article:\n\n${draftContent.body.substring(0, 1000)}`,
          title: draftContent.title,
        },
      });
      if (response.error) throw response.error;
      if (response.data?.article?.summary) {
        setDraftContent(prev => ({ ...prev, summary: response.data.article.summary }));
        toast.success('Excerpt generated!');
      }
    } catch (error) {
      toast.error('Failed to generate excerpt');
    } finally {
      setIsGeneratingExcerpt(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!draftContent.title) {
      toast.error('Please provide a title');
      return;
    }
    try {
      await createArticle.mutateAsync({
        title: draftContent.title,
        content: draftContent.body,
        summary: draftContent.summary,
        categories: draftContent.category ? [draftContent.category] : [],
        tags: draftContent.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: 'draft',
        featured_image_url: draftContent.featured_image_url || null,
      } as any);
      setDraftContent({ title: '', body: '', summary: '', category: '', tags: '', prompt: '', featured_image_url: '', scheduled_at: '' });
    } catch (error) {}
  };

  const handlePublishDraft = async () => {
    if (!draftContent.title || !draftContent.body) {
      toast.error('Title and content are required to publish');
      return;
    }
    if (!draftContent.summary) {
      toast.error('Please generate or write an excerpt before publishing');
      return;
    }
    try {
      await createArticle.mutateAsync({
        title: draftContent.title,
        content: draftContent.body,
        summary: draftContent.summary,
        categories: draftContent.category ? [draftContent.category] : [],
        tags: draftContent.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: 'published',
        featured_image_url: draftContent.featured_image_url || null,
        is_ai_generated: true,
      } as any);
      toast.success('Article published successfully!');
      setDraftContent({ title: '', body: '', summary: '', category: '', tags: '', prompt: '', featured_image_url: '', scheduled_at: '' });
    } catch (error) {}
  };

  const handlePublish = async (id: string) => {
    try {
      await publishArticle.mutateAsync(id);
    } catch (error) {}
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      await deleteArticle.mutateAsync(id);
    } catch (error) {}
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published': return <Badge className="bg-green-100 text-green-700">Published</Badge>;
      case 'pending_review': return <Badge className="bg-yellow-100 text-yellow-700">In Review</Badge>;
      case 'draft': return <Badge className="bg-gray-100 text-gray-700">Draft</Badge>;
      case 'archived': return <Badge className="bg-blue-100 text-blue-700">Archived</Badge>;
      case 'rejected': return <Badge className="bg-red-100 text-red-700">Rejected</Badge>;
      default: return null;
    }
  };

  const filteredContent = articles.filter(item => {
    const matchesSearch = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
            <Newspaper className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Magazine</h1>
            <p className="text-gray-600">AI-Powered Brand Licensing & IP Monetization News</p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Articles</p>
                <p className="text-2xl font-bold text-blue-900">{stats?.totalArticles || 0}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Published Today</p>
                <p className="text-2xl font-bold text-green-900">{stats?.publishedToday || 0}</p>
              </div>
              <Send className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Total Views</p>
                <p className="text-2xl font-bold text-purple-900">{(stats?.totalViews || 0).toLocaleString()}</p>
              </div>
              <Eye className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100/50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Avg. Engagement</p>
                <p className="text-2xl font-bold text-orange-900">{stats?.avgEngagement || 0}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="search" className="flex items-center gap-2">
            <Search className="h-4 w-4" /> Search & Scrape
          </TabsTrigger>
          <TabsTrigger value="create" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" /> AI Create
          </TabsTrigger>
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <FileText className="h-4 w-4" /> Manage Content
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" /> Preview
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" /> Analytics
          </TabsTrigger>
        </TabsList>

        {/* Search & Scrape Tab */}
        <TabsContent value="search" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" /> Content Sources ({sources.length})
                  </CardTitle>
                  <CardDescription>Manage RSS feeds, APIs, and scrapers for automatic content discovery</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleScrape} disabled={triggerScrape.isPending || sources.length === 0}>
                    {triggerScrape.isPending ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Zap className="h-4 w-4 mr-2" />}
                    Scrape All Sources
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddSource(!showAddSource)}>
                    {showAddSource ? 'Cancel' : '+ Add Source'}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {showAddSource && (
                <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
                  <h4 className="font-medium">Add New Content Source</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Input placeholder="Source name" value={newSource.name} onChange={(e) => setNewSource({ ...newSource, name: e.target.value })} />
                    <Input placeholder="URL (e.g., https://example.com/feed)" value={newSource.url} onChange={(e) => setNewSource({ ...newSource, url: e.target.value })} />
                    <Select value={newSource.source_type} onValueChange={(v: 'rss' | 'api' | 'scraper') => setNewSource({ ...newSource, source_type: v })}>
                      <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rss">RSS Feed</SelectItem>
                        <SelectItem value="api">API</SelectItem>
                        <SelectItem value="scraper">Web Scraper</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={handleAddSource} disabled={createSource.isPending}>
                      {createSource.isPending ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : null}
                      Add Source
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <Button key={cat} variant={newSource.categories.includes(cat) ? 'default' : 'outline'} size="sm"
                        onClick={() => {
                          const cats = newSource.categories.includes(cat) ? newSource.categories.filter(c => c !== cat) : [...newSource.categories, cat];
                          setNewSource({ ...newSource, categories: cats });
                        }} className="text-xs">{cat}</Button>
                    ))}
                  </div>
                </div>
              )}

              {sourcesLoading ? (
                <div className="text-center py-4"><RefreshCw className="h-6 w-6 animate-spin mx-auto" /></div>
              ) : sources.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Globe className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No content sources configured yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sources.map((source) => (
                    <Card key={source.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {getSourceTypeIcon(source.source_type)}
                            <h4 className="font-medium text-sm">{source.name}</h4>
                          </div>
                          <Badge variant={source.is_active ? 'default' : 'secondary'} className="text-xs">
                            {source.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground truncate mb-2">{source.url}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {source.categories?.slice(0, 3).map(cat => (
                            <Badge key={cat} variant="outline" className="text-xs">{cat}</Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{source.last_scraped_at ? `Last: ${new Date(source.last_scraped_at).toLocaleDateString()}` : 'Never scraped'}</span>
                          <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); handleScrapeSource(source.id); }} disabled={triggerScrape.isPending}>
                            <RefreshCw className={`h-3 w-3 mr-1 ${triggerScrape.isPending ? 'animate-spin' : ''}`} /> Scrape
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {scrapeJobs.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-sm mb-2">Recent Scrape Jobs</h4>
                  <div className="space-y-2">
                    {scrapeJobs.slice(0, 5).map((job) => (
                      <div key={job.id} className="flex items-center justify-between p-2 bg-muted/50 rounded text-xs">
                        <div className="flex items-center gap-2">
                          <Badge variant={job.status === 'completed' ? 'default' : job.status === 'failed' ? 'destructive' : 'secondary'} className="text-xs">{job.status}</Badge>
                          <span>{new Date(job.created_at).toLocaleString()}</span>
                        </div>
                        <span className="text-muted-foreground">Found: {job.articles_found} | Saved: {job.articles_saved}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Search className="h-5 w-5" /> Search Articles</CardTitle>
              <CardDescription>Find and filter scraped and AI-generated content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <div className="flex-1 min-w-[250px]">
                  <Input placeholder="Search articles..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full" />
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[130px]"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="pending_review">In Review</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[130px]"><SelectValue placeholder="Category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Button onClick={handleSearch} disabled={articlesLoading} size="default">
                  {articlesLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                  Search
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <Button key={cat} variant={selectedCategory === cat ? 'default' : 'outline'} size="sm"
                    onClick={() => setSelectedCategory(selectedCategory === cat ? 'all' : cat)} className="text-xs">{cat}</Button>
                ))}
              </div>

              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {articlesLoading ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-2" /><p>Loading articles...</p>
                    </div>
                  ) : filteredContent.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No articles found. Try scraping sources or creating content with AI.</p>
                    </div>
                  ) : (
                    filteredContent.map(item => (
                      <Card key={item.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {item.categories?.[0] && <Badge variant="outline">{item.categories[0]}</Badge>}
                                {item.is_ai_generated && <Badge className="bg-purple-100 text-purple-700"><Sparkles className="h-3 w-3 mr-1" />AI</Badge>}
                                {getStatusBadge(item.status)}
                              </div>
                              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{item.summary || item.content?.substring(0, 150)}...</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span>{item.author_name || 'Unknown'}</span>
                                <span>•</span>
                                <span>{new Date(item.created_at).toLocaleDateString()}</span>
                                {item.view_count > 0 && <><span>•</span><span>{item.view_count.toLocaleString()} views</span></>}
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="flex gap-1">
                                <Button size="icon" variant="ghost" onClick={() => setPreviewContent(item)}><Eye className="h-4 w-4" /></Button>
                                <Button size="icon" variant="ghost" onClick={() => { setEditingArticle(item); setIsEditorOpen(true); }}><Edit3 className="h-4 w-4" /></Button>
                                {item.status !== 'published' && (
                                  <Button size="icon" variant="ghost" onClick={() => handlePublish(item.id)} disabled={publishArticle.isPending}><Send className="h-4 w-4" /></Button>
                                )}
                                <Button size="icon" variant="ghost" className="text-red-500" onClick={() => handleDelete(item.id)} disabled={deleteArticle.isPending}><Trash2 className="h-4 w-4" /></Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Create Tab - Enhanced */}
        <TabsContent value="create" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Editor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" /> AI Content Generator
                </CardTitle>
                <CardDescription>Generate professional licensing and IP content with AI assistance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">AI Prompt</label>
                  <Textarea
                    placeholder="Describe what you want to write about... e.g., 'Write about the latest trends in sports licensing'"
                    value={draftContent.prompt}
                    onChange={(e) => setDraftContent({...draftContent, prompt: e.target.value})}
                    className="min-h-[80px]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select value={draftContent.category} onValueChange={(v) => setDraftContent({...draftContent, category: v})}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tags</label>
                    <Input placeholder="licensing, brand..." value={draftContent.tags} onChange={(e) => setDraftContent({...draftContent, tags: e.target.value})} />
                  </div>
                </div>
                <Button onClick={handleAIGenerate} disabled={generateAI.isPending} className="w-full">
                  {generateAI.isPending ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Brain className="h-4 w-4 mr-2" />}
                  {generateAI.isPending ? 'Generating...' : '1. Generate Article Content'}
                </Button>

                {/* Title */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <Input placeholder="Article title..." value={draftContent.title} onChange={(e) => setDraftContent({...draftContent, title: e.target.value})} />
                </div>

                {/* Excerpt / Summary */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">Excerpt / Summary</label>
                    <Button variant="outline" size="sm" onClick={handleGenerateExcerpt} disabled={isGeneratingExcerpt || !draftContent.body}>
                      {isGeneratingExcerpt ? <RefreshCw className="h-3 w-3 animate-spin mr-1" /> : <Sparkles className="h-3 w-3 mr-1" />}
                      Auto-generate
                    </Button>
                  </div>
                  <Textarea
                    placeholder="Brief summary for previews and SEO..."
                    value={draftContent.summary}
                    onChange={(e) => setDraftContent({...draftContent, summary: e.target.value})}
                    className="min-h-[60px]"
                  />
                </div>

                {/* Hero Image */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">Hero Image</label>
                    <Button variant="outline" size="sm" onClick={handleGenerateHeroImage} disabled={isGeneratingImage || !draftContent.title}>
                      {isGeneratingImage ? <RefreshCw className="h-3 w-3 animate-spin mr-1" /> : <Image className="h-3 w-3 mr-1" />}
                      Generate Image
                    </Button>
                  </div>
                  <Input
                    placeholder="Image URL or generate with AI..."
                    value={draftContent.featured_image_url}
                    onChange={(e) => setDraftContent({...draftContent, featured_image_url: e.target.value})}
                  />
                  {draftContent.featured_image_url && (
                    <img src={draftContent.featured_image_url} alt="Hero preview" className="w-full h-40 object-cover rounded-lg mt-2" />
                  )}
                </div>

                {/* Content */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Content</label>
                  <Textarea
                    placeholder="AI-generated content will appear here..."
                    value={draftContent.body}
                    onChange={(e) => setDraftContent({...draftContent, body: e.target.value})}
                    className="min-h-[200px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Live Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Eye className="h-5 w-5" /> Live Preview</CardTitle>
                <CardDescription>Preview how the article will look on the blog</CardDescription>
              </CardHeader>
              <CardContent>
                {draftContent.title || draftContent.body ? (
                  <ScrollArea className="h-[600px]">
                    <div className="prose prose-sm max-w-none">
                      {draftContent.featured_image_url && (
                        <img src={draftContent.featured_image_url} alt={draftContent.title} className="w-full h-48 object-cover rounded-lg mb-4" />
                      )}
                      <div className="flex gap-2 mb-3">
                        {draftContent.category && <Badge>{draftContent.category}</Badge>}
                        <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" /> {Math.max(1, Math.ceil((draftContent.body?.split(' ').length || 0) / 200))} min read</Badge>
                      </div>
                      <h2 className="text-2xl font-bold mb-3">{draftContent.title || 'Untitled'}</h2>
                      {draftContent.summary && (
                        <p className="text-muted-foreground italic border-l-4 border-primary/30 pl-3 mb-4">{draftContent.summary}</p>
                      )}
                      <div className="whitespace-pre-wrap text-sm leading-relaxed">{draftContent.body || 'No content yet...'}</div>
                      {draftContent.tags && (
                        <div className="mt-4 flex gap-2 flex-wrap">
                          {draftContent.tags.split(',').filter(t => t.trim()).map((tag, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">#{tag.trim()}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                ) : (
                  <div className="text-center text-muted-foreground py-12">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Start writing or generate content with AI</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Action Bar */}
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div className="text-sm text-muted-foreground">
                  {draftContent.title ? '✓ Title' : '○ Title'} • {draftContent.body ? '✓ Content' : '○ Content'} • {draftContent.summary ? '✓ Excerpt' : '○ Excerpt'} • {draftContent.featured_image_url ? '✓ Image' : '○ Image'}
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <Input
                    type="datetime-local"
                    value={draftContent.scheduled_at}
                    onChange={(e) => setDraftContent(prev => ({ ...prev, scheduled_at: e.target.value }))}
                    className="w-56"
                    placeholder="Schedule date/time"
                  />
                  <Button
                    variant="outline"
                    onClick={async () => {
                      if (!draftContent.scheduled_at) { toast.error('Pick a date/time first'); return; }
                      if (!draftContent.title || !draftContent.body) { toast.error('Title and content required'); return; }
                      try {
                        await createArticle.mutateAsync({
                          title: draftContent.title,
                          content: draftContent.body,
                          summary: draftContent.summary,
                          categories: draftContent.category ? [draftContent.category] : [],
                          tags: draftContent.tags.split(',').map(t => t.trim()).filter(Boolean),
                          status: 'scheduled' as any,
                          scheduled_at: new Date(draftContent.scheduled_at).toISOString(),
                          featured_image_url: draftContent.featured_image_url || null,
                          is_ai_generated: true,
                        } as any);
                        toast.success(`Scheduled for ${new Date(draftContent.scheduled_at).toLocaleString()}`);
                        setDraftContent({ title: '', body: '', summary: '', category: '', tags: '', prompt: '', featured_image_url: '', scheduled_at: '' });
                      } catch {}
                    }}
                    disabled={createArticle.isPending || !draftContent.title || !draftContent.body}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule
                  </Button>
                  <Button variant="outline" onClick={handleSaveDraft} disabled={createArticle.isPending || !draftContent.title}>
                    {createArticle.isPending ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Clock className="h-4 w-4 mr-2" />}
                    Save Draft
                  </Button>
                  <Button onClick={handlePublishDraft} disabled={createArticle.isPending || !draftContent.title || !draftContent.body}>
                    <Send className="h-4 w-4 mr-2" />
                    Publish Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Manage Content Tab */}
        <TabsContent value="manage" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Content Library</CardTitle>
                  <CardDescription>Manage all your articles and publications</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => refetchArticles()}>
                    <RefreshCw className="h-4 w-4 mr-2" /> Refresh
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {articlesLoading ? (
                  <div className="text-center py-8"><RefreshCw className="h-8 w-8 animate-spin mx-auto" /></div>
                ) : articles.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No articles yet. Create your first article!</p>
                  </div>
                ) : (
                  articles.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-start gap-4 flex-1">
                        {item.featured_image_url && (
                          <img src={item.featured_image_url} alt={item.title} className="w-20 h-14 object-cover rounded-lg flex-shrink-0" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {getStatusBadge(item.status)}
                            {item.categories?.[0] && <Badge variant="outline">{item.categories[0]}</Badge>}
                            {item.is_ai_generated && <Badge className="bg-purple-100 text-purple-700">AI</Badge>}
                          </div>
                          <h4 className="font-medium">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">{new Date(item.created_at).toLocaleDateString()} • {item.author_name || 'Unknown'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right text-sm">
                          <p className="font-medium">{item.view_count.toLocaleString()} views</p>
                        </div>
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" onClick={() => setPreviewContent(item)}><Eye className="h-4 w-4" /></Button>
                          <Button size="icon" variant="ghost" onClick={() => { setEditingArticle(item); setIsEditorOpen(true); }}><Edit3 className="h-4 w-4" /></Button>
                          {item.status !== 'published' && (
                            <Button size="icon" variant="ghost" onClick={() => handlePublish(item.id)} disabled={publishArticle.isPending}><Send className="h-4 w-4" /></Button>
                          )}
                          <Button size="icon" variant="ghost" className="text-red-500" onClick={() => handleDelete(item.id)} disabled={deleteArticle.isPending}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preview Tab */}
        <TabsContent value="preview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Content Preview</CardTitle>
              <CardDescription>Preview how your content will appear to readers</CardDescription>
            </CardHeader>
            <CardContent>
              {previewContent ? (
                <div className="max-w-3xl mx-auto">
                  {previewContent.featured_image_url && (
                    <img src={previewContent.featured_image_url} alt={previewContent.title} className="w-full h-64 object-cover rounded-lg mb-6" />
                  )}
                  <div className="flex items-center gap-2 mb-4">
                    {previewContent.categories?.[0] && <Badge>{previewContent.categories[0]}</Badge>}
                    {previewContent.is_ai_generated && <Badge className="bg-purple-100 text-purple-700">AI Generated</Badge>}
                    {getStatusBadge(previewContent.status)}
                  </div>
                  <h1 className="text-3xl font-bold mb-4">{previewContent.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span>{previewContent.author_name || 'Unknown'}</span>
                    <span>•</span>
                    <span>{new Date(previewContent.created_at).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{previewContent.view_count} views</span>
                  </div>
                  {previewContent.summary && (
                    <p className="text-lg text-muted-foreground mb-6 italic">{previewContent.summary}</p>
                  )}
                  <div className="prose prose-lg max-w-none whitespace-pre-wrap">{previewContent.content}</div>
                  {previewContent.tags && previewContent.tags.length > 0 && (
                    <div className="mt-6 flex gap-2">
                      {previewContent.tags.map((tag, i) => <Badge key={i} variant="outline">{tag}</Badge>)}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Select a content item to preview</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Content Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.slice(0, 6).map(cat => (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{cat}</span>
                        <span className="text-muted-foreground">{articles.filter(a => a.categories?.includes(cat)).length} articles</span>
                      </div>
                      <Progress value={articles.length > 0 ? (articles.filter(a => a.categories?.includes(cat)).length / articles.length) * 100 : 0} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5" /> Content Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span>Published</span><span className="font-bold">{articles.filter(a => a.status === 'published').length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span>Draft</span><span className="font-bold">{articles.filter(a => a.status === 'draft').length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span>In Review</span><span className="font-bold">{articles.filter(a => a.status === 'pending_review').length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span>Archived</span><span className="font-bold">{articles.filter(a => a.status === 'archived').length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {articles.slice(0, 5).map(article => (
                    <div key={article.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{article.title}</p>
                        <p className="text-sm text-muted-foreground">{new Date(article.created_at).toLocaleString()}</p>
                      </div>
                      {getStatusBadge(article.status)}
                    </div>
                  ))}
                  {articles.length === 0 && <p className="text-center text-muted-foreground py-4">No recent activity</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Article Editor Modal */}
      <ArticleEditorModal
        article={editingArticle}
        open={isEditorOpen}
        onOpenChange={setIsEditorOpen}
        onSave={async (id, updates) => { await updateArticle.mutateAsync({ id, updates }); }}
        onPublish={async (id) => { await publishArticle.mutateAsync(id); }}
        isSaving={updateArticle.isPending}
        isPublishing={publishArticle.isPending}
      />
    </div>
  );
};

export default AdminContentMagazine;
