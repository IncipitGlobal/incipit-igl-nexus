import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Sparkles, 
  FileText, 
  Eye, 
  Edit3, 
  Send, 
  Globe,
  Loader2,
  Calendar,
  Clock,
  CheckCircle,
  RefreshCw,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface ContentItem {
  id: string;
  title: string;
  content: string;
  category: string;
  status: 'draft' | 'preview' | 'published';
  source?: string;
  createdAt: Date;
}

const categories = [
  'Brand Licensing',
  'Co-Branding',
  'Creative Assets',
  'Copyrights',
  'Trademarks',
  'Licensing Agreements',
  'Royalty Management',
  'IP Protection'
];

export const ContentAgent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [generatedContent, setGeneratedContent] = useState<ContentItem | null>(null);
  const [contentList, setContentList] = useState<ContentItem[]>([
    {
      id: '1',
      title: 'Brand Licensing Best Practices 2024',
      content: 'Explore the latest trends in brand licensing...',
      category: 'Brand Licensing',
      status: 'published',
      source: 'https://licensing.org',
      createdAt: new Date()
    },
    {
      id: '2',
      title: 'Co-Branding Success Stories',
      content: 'Learn from the most successful co-branding partnerships...',
      category: 'Co-Branding',
      status: 'draft',
      createdAt: new Date()
    }
  ]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({ title: 'Please enter a search query', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    
    try {
      // Call AI to generate search-based content ideas
      const response = await supabase.functions.invoke('ai-assistant', {
        body: {
          type: 'general',
          data: {
            question: `Search and summarize the latest information about "${searchQuery}" in the context of ${selectedCategory || 'brand licensing and IP'}. Provide key insights, trends, and actionable takeaways for content creation.`
          }
        }
      });

      if (response.data?.result) {
        setSearchResults([response.data.result]);
        toast({ title: 'Search Complete', description: 'Found relevant content insights' });
      }
    } catch (error) {
      console.error('Search error:', error);
      toast({ title: 'Search failed', description: 'Please try again', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateContent = async () => {
    if (!selectedCategory) {
      toast({ title: 'Please select a category', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await supabase.functions.invoke('ai-assistant', {
        body: {
          type: 'general',
          data: {
            question: `Create a comprehensive, engaging article about ${selectedCategory}. Include:
            1. An attention-grabbing title
            2. Introduction with current industry context
            3. Key trends and insights (3-5 points)
            4. Best practices and recommendations
            5. Conclusion with actionable takeaways
            
            Make it professional, informative, and suitable for industry professionals.
            Format the content with clear sections and bullet points where appropriate.`
          }
        }
      });

      if (response.data?.result) {
        const newContent: ContentItem = {
          id: Date.now().toString(),
          title: `${selectedCategory}: Industry Insights`,
          content: response.data.result,
          category: selectedCategory,
          status: 'draft',
          createdAt: new Date()
        };
        setGeneratedContent(newContent);
        toast({ title: 'Content Generated', description: 'Review and edit before publishing' });
      }
    } catch (error) {
      console.error('Generation error:', error);
      toast({ title: 'Generation failed', description: 'Please try again', variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveContent = (status: 'draft' | 'preview' | 'published') => {
    if (generatedContent) {
      const updatedContent = { ...generatedContent, status };
      setContentList([updatedContent, ...contentList]);
      setGeneratedContent(null);
      toast({ 
        title: status === 'published' ? 'Content Published!' : `Content saved as ${status}`,
        description: status === 'published' ? 'Your content is now live' : 'You can edit it later'
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-500';
      case 'preview': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            AI Content Agent
          </CardTitle>
          <CardDescription>
            Search, create, and publish licensing content automatically
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 w-full mb-4">
              <TabsTrigger value="search">
                <Search className="h-4 w-4 mr-2" />
                Search
              </TabsTrigger>
              <TabsTrigger value="create">
                <Sparkles className="h-4 w-4 mr-2" />
                Create
              </TabsTrigger>
              <TabsTrigger value="preview">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </TabsTrigger>
              <TabsTrigger value="library">
                <BookOpen className="h-4 w-4 mr-2" />
                Library
              </TabsTrigger>
            </TabsList>

            <TabsContent value="search" className="space-y-4">
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <Input
                      placeholder="Search licensing trends, brand partnerships, IP news..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button onClick={handleSearch} disabled={isLoading}>
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                  </Button>
                </div>

                {searchResults.length > 0 && (
                  <Card className="bg-muted/50">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Globe className="h-4 w-4 text-primary" />
                        Search Results
                      </h4>
                      <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
                        {searchResults[0]}
                      </div>
                      <Button 
                        onClick={() => {
                          setActiveTab('create');
                        }} 
                        className="mt-4"
                        variant="outline"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Content from Results
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="create" className="space-y-4">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Content Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handleGenerateContent} disabled={isLoading} className="w-full">
                      {isLoading ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          Generate Content
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                {generatedContent && (
                  <Card className="border-primary/20">
                    <CardHeader className="pb-2">
                      <Input
                        value={generatedContent.title}
                        onChange={(e) => setGeneratedContent({ ...generatedContent, title: e.target.value })}
                        className="text-lg font-semibold border-none p-0 focus-visible:ring-0"
                      />
                      <div className="flex gap-2">
                        <Badge variant="outline">{generatedContent.category}</Badge>
                        <Badge variant="secondary">
                          <Clock className="h-3 w-3 mr-1" />
                          Just now
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        value={generatedContent.content}
                        onChange={(e) => setGeneratedContent({ ...generatedContent, content: e.target.value })}
                        rows={12}
                        className="resize-none"
                      />
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" onClick={() => handleSaveContent('draft')}>
                          <FileText className="h-4 w-4 mr-2" />
                          Save Draft
                        </Button>
                        <Button variant="outline" onClick={() => handleSaveContent('preview')}>
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button onClick={() => handleSaveContent('published')}>
                          <Send className="h-4 w-4 mr-2" />
                          Publish
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="preview" className="space-y-4">
              {generatedContent ? (
                <Card>
                  <CardHeader>
                    <CardTitle>{generatedContent.title}</CardTitle>
                    <div className="flex gap-2">
                      <Badge>{generatedContent.category}</Badge>
                      <Badge variant="outline">Preview Mode</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                      {generatedContent.content}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No content to preview. Generate content first.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="library" className="space-y-4">
              <div className="space-y-3">
                {contentList.map((item) => (
                  <Card key={item.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                            {item.content.substring(0, 150)}...
                          </p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="outline">{item.category}</Badge>
                            <Badge className={getStatusColor(item.status)}>
                              {item.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center">
                              <Calendar className="h-3 w-3 mr-1" />
                              {item.createdAt.toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon">
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Auto-publish Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Auto-Publish Schedule
          </CardTitle>
          <CardDescription>
            Configure automatic content generation and publishing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="font-medium">Daily Digest</p>
                <p className="text-sm text-muted-foreground">Active - 9:00 AM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="font-medium">Trend Reports</p>
                <p className="text-sm text-muted-foreground">Weekly - Monday</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                <RefreshCw className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="font-medium">Content Refresh</p>
                <p className="text-sm text-muted-foreground">Bi-weekly</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
