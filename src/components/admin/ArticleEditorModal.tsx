 import React, { useState, useEffect } from 'react';
 import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
 } from '@/components/ui/dialog';
 import { Button } from '@/components/ui/button';
 import { Input } from '@/components/ui/input';
 import { Textarea } from '@/components/ui/textarea';
 import { Badge } from '@/components/ui/badge';
 import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
 import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
 import { ScrollArea } from '@/components/ui/scroll-area';
 import { Card, CardContent } from '@/components/ui/card';
 import { 
   Eye, 
   Edit3, 
   Save, 
   Send, 
   RefreshCw, 
   Sparkles,
   Image,
   X,
   Clock,
   FileText
 } from 'lucide-react';
 import { toast } from 'sonner';
 import { supabase } from '@/integrations/supabase/client';
 import type { ContentArticle } from '@/hooks/useContentMagazine';
 
 const categories = [
   'Licensing', 'Co-Branding', 'Live Events', 'Fashion', 
   'Sports', 'Publishing', 'Celebrities', 'Gaming', 
   'Tourism', 'Tech', 'Toys', 'Entertainment'
 ];
 
 interface ArticleEditorModalProps {
   article: ContentArticle | null;
   open: boolean;
   onOpenChange: (open: boolean) => void;
   onSave: (id: string, updates: Partial<ContentArticle>) => Promise<void>;
   onPublish: (id: string) => Promise<void>;
   isSaving?: boolean;
   isPublishing?: boolean;
 }
 
 export const ArticleEditorModal: React.FC<ArticleEditorModalProps> = ({
   article,
   open,
   onOpenChange,
   onSave,
   onPublish,
   isSaving = false,
   isPublishing = false,
 }) => {
   const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
   const [editedArticle, setEditedArticle] = useState<Partial<ContentArticle>>({});
   const [isRewriting, setIsRewriting] = useState(false);
   const [isGeneratingImage, setIsGeneratingImage] = useState(false);
   const [tagsInput, setTagsInput] = useState('');
 
   useEffect(() => {
     if (article) {
       setEditedArticle({
         title: article.title,
         content: article.content,
         summary: article.summary,
         categories: article.categories || [],
         tags: article.tags || [],
         featured_image_url: article.featured_image_url,
         status: article.status,
       });
       setTagsInput(article.tags?.join(', ') || '');
     }
   }, [article]);
 
   const handleRewriteWithAI = async () => {
     if (!editedArticle.content) {
       toast.error('No content to rewrite');
       return;
     }
 
     setIsRewriting(true);
     try {
       const response = await supabase.functions.invoke('content-ai-generator', {
         body: {
           prompt: `Rewrite and improve the following article while maintaining its key message and facts. Make it more engaging and professional:\n\n${editedArticle.content}`,
           title: editedArticle.title,
           category: editedArticle.categories?.[0],
         },
       });
 
       if (response.error) throw response.error;
 
       if (response.data?.article?.content) {
         setEditedArticle(prev => ({
           ...prev,
           content: response.data.article.content,
           summary: response.data.article.summary || prev.summary,
         }));
         toast.success('Article rewritten with AI!');
       }
     } catch (error) {
       toast.error('Failed to rewrite article with AI');
       console.error(error);
     } finally {
       setIsRewriting(false);
     }
   };
 
   const handleGenerateHeroImage = async () => {
     if (!editedArticle.title) {
       toast.error('Please add a title first');
       return;
     }
 
     setIsGeneratingImage(true);
     try {
       const response = await supabase.functions.invoke('content-ai-generator', {
         body: {
           prompt: `Generate a professional hero image concept for an article titled: "${editedArticle.title}". Category: ${editedArticle.categories?.[0] || 'Business'}`,
           generateImage: true,
           title: editedArticle.title,
         },
       });
 
       if (response.error) throw response.error;
 
       if (response.data?.imageUrl) {
         setEditedArticle(prev => ({
           ...prev,
           featured_image_url: response.data.imageUrl,
         }));
         toast.success('Hero image generated!');
       } else {
         // Fallback to placeholder with category-based color
         const colors = ['6366f1', '8b5cf6', 'ec4899', 'f59e0b', '10b981', '3b82f6'];
         const color = colors[Math.floor(Math.random() * colors.length)];
         const imageUrl = `https://placehold.co/1200x630/${color}/white?text=${encodeURIComponent(editedArticle.title?.slice(0, 30) || 'Article')}`;
         setEditedArticle(prev => ({
           ...prev,
           featured_image_url: imageUrl,
         }));
         toast.success('Placeholder hero image generated!');
       }
     } catch (error) {
       toast.error('Failed to generate hero image');
       console.error(error);
     } finally {
       setIsGeneratingImage(false);
     }
   };
 
   const handleSaveDraft = async () => {
     if (!article) return;
     
     const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
     await onSave(article.id, {
       ...editedArticle,
       tags,
       status: 'draft',
     });
   };
 
   const handleSaveAndPublish = async () => {
     if (!article) return;
 
     // First save, then publish
     const tags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
     await onSave(article.id, {
       ...editedArticle,
       tags,
     });
     await onPublish(article.id);
     onOpenChange(false);
   };
 
   if (!article) return null;
 
   return (
     <Dialog open={open} onOpenChange={onOpenChange}>
       <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden flex flex-col">
         <DialogHeader>
           <div className="flex items-center justify-between">
             <div>
               <DialogTitle className="flex items-center gap-2">
                 <FileText className="h-5 w-5" />
                 Article Editor
               </DialogTitle>
               <DialogDescription>
                 Edit, preview, and publish your article
               </DialogDescription>
             </div>
             <div className="flex items-center gap-2">
               <Badge variant={article.status === 'published' ? 'default' : 'secondary'}>
                 {article.status}
               </Badge>
               {article.is_ai_generated && (
                 <Badge className="bg-purple-100 text-purple-700">
                   <Sparkles className="h-3 w-3 mr-1" />
                   AI Generated
                 </Badge>
               )}
             </div>
           </div>
         </DialogHeader>
 
         <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'edit' | 'preview')} className="flex-1 flex flex-col overflow-hidden">
           <TabsList className="grid w-full grid-cols-2">
             <TabsTrigger value="edit" className="flex items-center gap-2">
               <Edit3 className="h-4 w-4" />
               Edit
             </TabsTrigger>
             <TabsTrigger value="preview" className="flex items-center gap-2">
               <Eye className="h-4 w-4" />
               Preview
             </TabsTrigger>
           </TabsList>
 
           <TabsContent value="edit" className="flex-1 overflow-hidden mt-4">
             <ScrollArea className="h-[60vh] pr-4">
               <div className="space-y-4">
                 {/* Hero Image */}
                 <div>
                   <label className="text-sm font-medium mb-2 block">Hero Image</label>
                   <div className="flex gap-2">
                     <Input
                       placeholder="Image URL..."
                       value={editedArticle.featured_image_url || ''}
                       onChange={(e) => setEditedArticle(prev => ({ ...prev, featured_image_url: e.target.value }))}
                       className="flex-1"
                     />
                     <Button 
                       variant="outline" 
                       onClick={handleGenerateHeroImage}
                       disabled={isGeneratingImage}
                     >
                       {isGeneratingImage ? (
                         <RefreshCw className="h-4 w-4 animate-spin mr-2" />
                       ) : (
                         <Image className="h-4 w-4 mr-2" />
                       )}
                       Generate
                     </Button>
                   </div>
                   {editedArticle.featured_image_url && (
                     <div className="mt-2 relative">
                       <img 
                         src={editedArticle.featured_image_url} 
                         alt="Hero" 
                         className="w-full h-40 object-cover rounded-lg"
                       />
                       <Button
                         variant="destructive"
                         size="icon"
                         className="absolute top-2 right-2 h-6 w-6"
                         onClick={() => setEditedArticle(prev => ({ ...prev, featured_image_url: null }))}
                       >
                         <X className="h-3 w-3" />
                       </Button>
                     </div>
                   )}
                 </div>
 
                 {/* Title */}
                 <div>
                   <label className="text-sm font-medium mb-2 block">Title</label>
                   <Input
                     placeholder="Article title..."
                     value={editedArticle.title || ''}
                     onChange={(e) => setEditedArticle(prev => ({ ...prev, title: e.target.value }))}
                   />
                 </div>
 
                 {/* Summary */}
                 <div>
                   <label className="text-sm font-medium mb-2 block">Summary</label>
                   <Textarea
                     placeholder="Brief summary of the article..."
                     value={editedArticle.summary || ''}
                     onChange={(e) => setEditedArticle(prev => ({ ...prev, summary: e.target.value }))}
                     className="min-h-[80px]"
                   />
                 </div>
 
                 {/* Content with AI Rewrite */}
                 <div>
                   <div className="flex items-center justify-between mb-2">
                     <label className="text-sm font-medium">Content</label>
                     <Button 
                       variant="outline" 
                       size="sm"
                       onClick={handleRewriteWithAI}
                       disabled={isRewriting}
                     >
                       {isRewriting ? (
                         <RefreshCw className="h-3 w-3 animate-spin mr-2" />
                       ) : (
                         <Sparkles className="h-3 w-3 mr-2" />
                       )}
                       Rewrite with AI
                     </Button>
                   </div>
                   <Textarea
                     placeholder="Article content..."
                     value={editedArticle.content || ''}
                     onChange={(e) => setEditedArticle(prev => ({ ...prev, content: e.target.value }))}
                     className="min-h-[250px]"
                   />
                 </div>
 
                 {/* Category */}
                 <div>
                   <label className="text-sm font-medium mb-2 block">Category</label>
                   <Select 
                     value={editedArticle.categories?.[0] || ''} 
                     onValueChange={(v) => setEditedArticle(prev => ({ ...prev, categories: [v] }))}
                   >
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
 
                 {/* Tags */}
                 <div>
                   <label className="text-sm font-medium mb-2 block">Tags (comma separated)</label>
                   <Input
                     placeholder="licensing, brand, partnership..."
                     value={tagsInput}
                     onChange={(e) => setTagsInput(e.target.value)}
                   />
                   <div className="flex flex-wrap gap-1 mt-2">
                     {tagsInput.split(',').filter(t => t.trim()).map((tag, i) => (
                       <Badge key={i} variant="outline" className="text-xs">
                         {tag.trim()}
                       </Badge>
                     ))}
                   </div>
                 </div>
               </div>
             </ScrollArea>
           </TabsContent>
 
           <TabsContent value="preview" className="flex-1 overflow-hidden mt-4">
             <ScrollArea className="h-[60vh]">
               <Card>
                 <CardContent className="p-6">
                   {editedArticle.featured_image_url && (
                     <img 
                       src={editedArticle.featured_image_url} 
                       alt={editedArticle.title || 'Hero'}
                       className="w-full h-64 object-cover rounded-lg mb-6"
                     />
                   )}
                   <div className="flex flex-wrap gap-2 mb-4">
                     {editedArticle.categories?.map(cat => (
                       <Badge key={cat}>{cat}</Badge>
                     ))}
                   </div>
                   <h1 className="text-3xl font-bold mb-4">{editedArticle.title || 'Untitled'}</h1>
                   {editedArticle.summary && (
                     <p className="text-lg text-muted-foreground mb-6 italic">
                       {editedArticle.summary}
                     </p>
                   )}
                   <div className="prose prose-lg max-w-none">
                     <div className="whitespace-pre-wrap">
                       {editedArticle.content || 'No content yet...'}
                     </div>
                   </div>
                   <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t">
                     {tagsInput.split(',').filter(t => t.trim()).map((tag, i) => (
                       <Badge key={i} variant="secondary" className="text-xs">
                         #{tag.trim()}
                       </Badge>
                     ))}
                   </div>
                 </CardContent>
               </Card>
             </ScrollArea>
           </TabsContent>
         </Tabs>
 
         {/* Action Buttons */}
         <div className="flex justify-between items-center pt-4 border-t mt-4">
           <Button variant="ghost" onClick={() => onOpenChange(false)}>
             Cancel
           </Button>
           <div className="flex gap-2">
             <Button 
               variant="outline" 
               onClick={handleSaveDraft}
               disabled={isSaving}
             >
               {isSaving ? (
                 <RefreshCw className="h-4 w-4 animate-spin mr-2" />
               ) : (
                 <Clock className="h-4 w-4 mr-2" />
               )}
               Save Draft
             </Button>
             <Button 
               onClick={handleSaveAndPublish}
               disabled={isSaving || isPublishing}
             >
               {isPublishing ? (
                 <RefreshCw className="h-4 w-4 animate-spin mr-2" />
               ) : (
                 <Send className="h-4 w-4 mr-2" />
               )}
               Save & Publish
             </Button>
           </div>
         </div>
       </DialogContent>
     </Dialog>
   );
 };
 
 export default ArticleEditorModal;