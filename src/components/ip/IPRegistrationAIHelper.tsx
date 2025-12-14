import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Bot, 
  Send, 
  Sparkles,
  Lightbulb,
  FileText,
  Shield,
  Palette,
  Loader2,
  MessageSquare,
  Copyright
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const IPRegistrationAIHelper: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your IP Registration Assistant. I can help you with:\n\n• **Creative Assets** - Art, music, designs, digital content\n• **Copyrights** - Literary, musical, artistic works\n• **Trademarks** - Brand names, logos, service marks\n\nHow can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const quickActions = [
    { label: 'What IP type for my brand?', icon: Shield },
    { label: 'Copyright vs Trademark?', icon: Copyright },
    { label: 'Protect my artwork', icon: Palette },
    { label: 'Registration process', icon: FileText }
  ];

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: {
          type: 'ip-registration-help',
          context: {
            messages: [...messages, userMessage].map(m => ({
              role: m.role,
              content: m.content
            })),
            question: messageText
          }
        }
      });

      if (error) throw error;

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data?.result || "I apologize, but I couldn't process your request. Please try again.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting right now. Here are some general tips:\n\n• **Creative Assets**: Best for digital content, art, and designs\n• **Copyrights**: Protects original creative works automatically\n• **Trademarks**: Register your brand names and logos\n\nPlease try again in a moment.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action);
  };

  return (
    <Card className="h-full border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-lg font-bold">
          <div className="bg-primary/10 p-2 rounded-lg mr-3">
            <Bot className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center">
              IP Registration Helper
              <Badge className="ml-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs">
                <Sparkles className="h-3 w-3 mr-1" />
                AI
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground font-normal mt-1">
              Get guidance on registering your IP
            </p>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              className="text-xs h-7 px-2"
              onClick={() => handleQuickAction(action.label)}
              disabled={isLoading}
            >
              <action.icon className="h-3 w-3 mr-1" />
              {action.label}
            </Button>
          ))}
        </div>

        {/* Chat Messages */}
        <ScrollArea className="h-64 pr-4" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id} 
                className={`flex items-start gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`p-1.5 rounded-full ${
                  message.role === 'assistant' 
                    ? 'bg-primary/10' 
                    : 'bg-secondary/10'
                }`}>
                  {message.role === 'assistant' ? (
                    <Bot className="h-4 w-4 text-primary" />
                  ) : (
                    <MessageSquare className="h-4 w-4 text-secondary-foreground" />
                  )}
                </div>
                <div className={`flex-1 p-3 rounded-lg text-sm ${
                  message.role === 'assistant' 
                    ? 'bg-card border' 
                    : 'bg-primary text-primary-foreground'
                }`}>
                  <div 
                    className="prose prose-sm max-w-none dark:prose-invert"
                    dangerouslySetInnerHTML={{ 
                      __html: message.content
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/\n/g, '<br/>')
                        .replace(/• /g, '• ')
                    }} 
                  />
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="bg-primary/10 p-1.5 rounded-full">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 p-3 rounded-lg bg-card border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about IP registration..."
            className="flex-1 text-sm"
            disabled={isLoading}
          />
          <Button 
            type="submit"
            size="sm"
            disabled={!input.trim() || isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>

        {/* IP Type Cards */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-center">
            <Palette className="h-4 w-4 mx-auto mb-1 text-blue-600" />
            <p className="text-xs font-medium text-blue-700 dark:text-blue-300">Creative</p>
          </div>
          <div className="p-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-center">
            <Copyright className="h-4 w-4 mx-auto mb-1 text-green-600" />
            <p className="text-xs font-medium text-green-700 dark:text-green-300">Copyright</p>
          </div>
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 text-center">
            <Shield className="h-4 w-4 mx-auto mb-1 text-purple-600" />
            <p className="text-xs font-medium text-purple-700 dark:text-purple-300">Trademark</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default IPRegistrationAIHelper;
