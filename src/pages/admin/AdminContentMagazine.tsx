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
  Search, 
  Globe, 
  MapPin, 
  Newspaper, 
  Sparkles, 
  FileText, 
  Eye, 
  Send, 
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  RefreshCw,
  Clock,
  CheckCircle,
  XCircle,
  Edit3,
  Trash2,
  Download,
  Share2,
  Filter,
  Zap,
  Brain,
  Rocket,
  Target
} from 'lucide-react';
import { toast } from 'sonner';

interface ContentItem {
  id: string;
  title: string;
  category: string;
  source: string;
  region: 'worldwide' | 'local';
  status: 'draft' | 'review' | 'published';
  createdAt: string;
  views: number;
  engagement: number;
  aiScore: number;
  thumbnail?: string;
  excerpt: string;
}

const categories = [
  'Licensing', 'Co-Branding', 'Live Events', 'Fashion', 
  'Sports', 'Publishing', 'Celebrities', 'Gaming', 
  'Tourism', 'Tech', 'Toys', 'Entertainment'
];

const mockContent: ContentItem[] = [
  {
    id: '1',
    title: 'Major Fashion Brand Announces Global Licensing Partnership',
    category: 'Fashion',
    source: 'Fashion Weekly',
    region: 'worldwide',
    status: 'published',
    createdAt: '2026-01-28T10:00:00Z',
    views: 12500,
    engagement: 8.5,
    aiScore: 92,
    excerpt: 'A groundbreaking licensing deal set to reshape the fashion industry...'
  },
  {
    id: '2',
    title: 'Gaming Industry Sets New Licensing Records in Q4',
    category: 'Gaming',
    source: 'Game Industry News',
    region: 'worldwide',
    status: 'published',
    createdAt: '2026-01-27T15:30:00Z',
    views: 8900,
    engagement: 7.2,
    aiScore: 88,
    excerpt: 'The gaming sector continues to dominate licensing revenue...'
  },
  {
    id: '3',
    title: 'Local Sports Team Partners with Tech Giant for Merchandise',
    category: 'Sports',
    source: 'Sports Business Journal',
    region: 'local',
    status: 'review',
    createdAt: '2026-01-28T08:00:00Z',
    views: 0,
    engagement: 0,
    aiScore: 85,
    excerpt: 'Innovative partnership brings smart technology to fan merchandise...'
  },
  {
    id: '4',
    title: 'Celebrity Brand Licensing Trends for 2026',
    category: 'Celebrities',
    source: 'Brand Licensing Insider',
    region: 'worldwide',
    status: 'draft',
    createdAt: '2026-01-28T09:00:00Z',
    views: 0,
    engagement: 0,
    aiScore: 78,
    excerpt: 'Analysis of emerging trends in celebrity brand partnerships...'
  },
  {
    id: '5',
    title: 'Tourism Industry Embraces IP Licensing for Experiences',
    category: 'Tourism',
    source: 'Travel Trade Weekly',
    region: 'worldwide',
    status: 'published',
    createdAt: '2026-01-26T12:00:00Z',
    views: 5600,
    engagement: 6.8,
    aiScore: 90,
    excerpt: 'Theme parks and attractions leverage popular IPs for immersive experiences...'
  }
];

const AdminContentMagazine: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<'all' | 'worldwide' | 'local'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isSearching, setIsSearching] = useState(false);
  const [isScraping, setIsScraping] = useState(false);
  const [content, setContent] = useState<ContentItem[]>(mockContent);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [draftContent, setDraftContent] = useState({
    title: '',
    body: '',
    category: '',
    tags: ''
  });
  const [previewContent, setPreviewContent] = useState<ContentItem | null>(null);

  const handleSearch = async () => {
    setIsSearching(true);
    toast.info('Searching for licensing content...');
    
    // Simulate search
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSearching(false);
    toast.success(`Found 15 articles for "${searchQuery}"`);
  };

  const handleScrape = async () => {
    setIsScraping(true);
    toast.info('Scraping content sources...');
    
    // Simulate scraping progress
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsScraping(false);
    toast.success('Content scraped successfully! 25 new articles found.');
  };

  const handleAIGenerate = async () => {
    setAiGenerating(true);
    toast.info('AI is generating content...');
    
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setDraftContent({
      ...draftContent,
      title: 'The Future of Brand Licensing: AI-Driven Strategies for 2026',
      body: `The brand licensing industry is undergoing a revolutionary transformation as artificial intelligence reshapes how companies approach partnerships and monetization.

Key Insights:
• AI-powered analytics now predict licensing success rates with 89% accuracy
• Automated brand matching has reduced deal negotiation time by 60%
• Real-time market analysis enables dynamic royalty pricing

Industry leaders are increasingly adopting AI tools to identify emerging opportunities in sectors like gaming, sports, and entertainment. The convergence of technology and creative IP management is creating unprecedented value for licensors and licensees alike.

Market Forecast:
The global licensing market is projected to reach $340 billion by 2027, with AI-optimized partnerships accounting for 35% of new deals. Companies that embrace these technologies early are positioned to capture significant market share.`
    });
    
    setAiGenerating(false);
    toast.success('AI content generated successfully!');
  };

  const handleAICheck = async (contentId: string) => {
    toast.info('AI is analyzing content quality...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Content analysis complete: 92% quality score, no issues found.');
  };

  const handlePublish = async (contentId: string) => {
    setContent(prev => prev.map(c => 
      c.id === contentId ? { ...c, status: 'published' as const } : c
    ));
    toast.success('Content published successfully!');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge className="bg-green-100 text-green-700">Published</Badge>;
      case 'review':
        return <Badge className="bg-yellow-100 text-yellow-700">In Review</Badge>;
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-700">Draft</Badge>;
      default:
        return null;
    }
  };

  const filteredContent = content.filter(item => {
    const matchesRegion = selectedRegion === 'all' || item.region === selectedRegion;
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesCategory && matchesSearch;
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
                <p className="text-2xl font-bold text-blue-900">1,247</p>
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
                <p className="text-2xl font-bold text-green-900">23</p>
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
                <p className="text-2xl font-bold text-purple-900">89.5K</p>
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
                <p className="text-2xl font-bold text-orange-900">7.8%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 mb-6">
          <TabsTrigger value="search" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Search & Scrape
          </TabsTrigger>
          <TabsTrigger value="create" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI Create
          </TabsTrigger>
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Manage Content
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Preview
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Search & Scrape Tab */}
        <TabsContent value="search" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Worldwide & Local Content Discovery
              </CardTitle>
              <CardDescription>
                Search and scrape content from licensing, co-branding, and IP monetization sources globally
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search Controls */}
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[300px]">
                  <Input
                    placeholder="Search for licensing news, co-branding deals, IP trends..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedRegion} onValueChange={(v: 'all' | 'worldwide' | 'local') => setSelectedRegion(v)}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="worldwide">
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Worldwide
                      </div>
                    </SelectItem>
                    <SelectItem value="local">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        Local
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={handleSearch} disabled={isSearching}>
                  {isSearching ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
                  Search
                </Button>
                <Button onClick={handleScrape} disabled={isScraping} variant="outline">
                  {isScraping ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Zap className="h-4 w-4 mr-2" />}
                  Scrape Sources
                </Button>
              </div>

              {/* Category Quick Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(selectedCategory === cat ? 'all' : cat)}
                    className="text-xs"
                  >
                    {cat}
                  </Button>
                ))}
              </div>

              {/* Results */}
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {filteredContent.map(item => (
                    <Card key={item.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline">{item.category}</Badge>
                              <Badge variant={item.region === 'worldwide' ? 'default' : 'secondary'}>
                                {item.region === 'worldwide' ? <Globe className="h-3 w-3 mr-1" /> : <MapPin className="h-3 w-3 mr-1" />}
                                {item.region}
                              </Badge>
                              {getStatusBadge(item.status)}
                            </div>
                            <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{item.excerpt}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{item.source}</span>
                              <span>•</span>
                              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                              {item.views > 0 && (
                                <>
                                  <span>•</span>
                                  <span>{item.views.toLocaleString()} views</span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div className="flex items-center gap-1">
                              <Brain className="h-4 w-4 text-purple-500" />
                              <span className="text-sm font-medium">{item.aiScore}%</span>
                            </div>
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" onClick={() => handleAICheck(item.id)}>
                                <Sparkles className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost" onClick={() => setPreviewContent(item)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost">
                                <Edit3 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Create Tab */}
        <TabsContent value="create" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  AI Content Generator
                </CardTitle>
                <CardDescription>
                  Generate professional licensing and IP content with AI assistance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={draftContent.category} onValueChange={(v) => setDraftContent({...draftContent, category: v})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <Input
                    placeholder="Enter article title..."
                    value={draftContent.title}
                    onChange={(e) => setDraftContent({...draftContent, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Content</label>
                  <Textarea
                    placeholder="Write your content or let AI generate it..."
                    value={draftContent.body}
                    onChange={(e) => setDraftContent({...draftContent, body: e.target.value})}
                    className="min-h-[300px]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Tags</label>
                  <Input
                    placeholder="licensing, brand, partnership..."
                    value={draftContent.tags}
                    onChange={(e) => setDraftContent({...draftContent, tags: e.target.value})}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAIGenerate} disabled={aiGenerating} className="flex-1">
                    {aiGenerating ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Brain className="h-4 w-4 mr-2" />}
                    AI Generate
                  </Button>
                  <Button variant="outline">
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI Improve
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Live Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {draftContent.title || draftContent.body ? (
                  <div className="prose prose-sm max-w-none">
                    <h2 className="text-xl font-bold mb-4">{draftContent.title || 'Untitled'}</h2>
                    <div className="text-muted-foreground whitespace-pre-wrap">
                      {draftContent.body || 'No content yet...'}
                    </div>
                    <div className="mt-4 flex gap-2">
                      {draftContent.tags?.split(',').map((tag, i) => (
                        <Badge key={i} variant="outline">{tag.trim()}</Badge>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-12">
                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Start writing or generate content with AI</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Clock className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  <Button variant="outline">
                    <Target className="h-4 w-4 mr-2" />
                    Schedule
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI Review
                  </Button>
                  <Button>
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
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {content.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        {getStatusBadge(item.status)}
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(item.createdAt).toLocaleDateString()} • {item.source}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right text-sm">
                        <p className="font-medium">{item.views.toLocaleString()} views</p>
                        <p className="text-muted-foreground">{item.engagement}% engagement</p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" onClick={() => handleAICheck(item.id)}>
                          <Sparkles className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        {item.status !== 'published' && (
                          <Button size="icon" variant="ghost" onClick={() => handlePublish(item.id)}>
                            <Send className="h-4 w-4" />
                          </Button>
                        )}
                        <Button size="icon" variant="ghost">
                          <Share2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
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
                  <div className="flex items-center gap-2 mb-4">
                    <Badge>{previewContent.category}</Badge>
                    <Badge variant="outline">{previewContent.region}</Badge>
                    {getStatusBadge(previewContent.status)}
                  </div>
                  <h1 className="text-3xl font-bold mb-4">{previewContent.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                    <span>{previewContent.source}</span>
                    <span>•</span>
                    <span>{new Date(previewContent.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="prose prose-lg max-w-none">
                    <p>{previewContent.excerpt}</p>
                    <p className="text-muted-foreground italic">
                      [Full article content would appear here...]
                    </p>
                  </div>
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
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Content Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.slice(0, 6).map((cat, i) => (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{cat}</span>
                        <span className="text-muted-foreground">{Math.floor(Math.random() * 10000)} views</span>
                      </div>
                      <Progress value={Math.random() * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Audience Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span>Brand Owners</span>
                    <span className="font-bold">35%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span>Licensees</span>
                    <span className="font-bold">28%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span>Agencies</span>
                    <span className="font-bold">22%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span>Others</span>
                    <span className="font-bold">15%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Publishing Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center">
                      <p className="text-sm font-medium mb-2">{day}</p>
                      <div className="space-y-1">
                        {Array.from({ length: Math.floor(Math.random() * 4) + 1 }).map((_, i) => (
                          <div key={i} className="h-8 bg-primary/20 rounded text-xs flex items-center justify-center">
                            {Math.floor(Math.random() * 12) + 8}:00
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminContentMagazine;