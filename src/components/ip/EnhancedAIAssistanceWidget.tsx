
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Brain, 
  Lightbulb, 
  FileText, 
  Search,
  Zap,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Shield,
  Sparkles,
  MessageSquare,
  Bot,
  Send
} from 'lucide-react';

const EnhancedAIAssistanceWidget: React.FC = () => {
  const [activeStep, setActiveStep] = useState('analysis');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      type: 'ai',
      message: "I've analyzed your IP submission. Based on the technical description, I recommend focusing on the novel algorithmic approach in your patent claims."
    }
  ]);

  const aiSuggestions = [
    {
      title: "Patent Classification",
      description: "Your invention appears to fit in Class G06F (Electric digital data processing)",
      confidence: 95,
      type: "classification"
    },
    {
      title: "Prior Art Analysis",
      description: "Found 3 similar patents. Your innovation shows 78% novelty score",
      confidence: 87,
      type: "analysis"
    },
    {
      title: "Market Opportunity",
      description: "High commercial potential in healthcare AI sector ($2.1B market)",
      confidence: 92,
      type: "market"
    }
  ];

  const workflowSteps = [
    { id: 'analysis', label: 'AI Analysis', icon: Brain, status: 'completed' },
    { id: 'classification', label: 'Classification', icon: FileText, status: 'active' },
    { id: 'validation', label: 'Validation', icon: CheckCircle, status: 'pending' },
    { id: 'optimization', label: 'Optimization', icon: Zap, status: 'pending' }
  ];

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    const userMessage = { type: 'user', message: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput('');
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        type: 'ai',
        message: "I understand your question. Based on your IP details, I recommend reviewing the claims structure to ensure maximum protection scope."
      };
      setChatMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="h-full border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-lg font-bold">
          <div className="bg-blue-100 p-2 rounded-lg mr-3">
            <Bot className="h-5 w-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center">
              AI Assistant
              <Badge className="ml-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs">
                <Sparkles className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            </div>
            <p className="text-sm text-gray-600 font-normal mt-1">
              Intelligent guidance for optimal IP registration
            </p>
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Workflow Progress */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 flex items-center text-sm">
            <Zap className="h-4 w-4 mr-2 text-blue-600" />
            Registration Workflow
          </h3>
          <div className="space-y-1">
            {workflowSteps.map((step) => (
              <div key={step.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/50 transition-colors">
                <div className={`p-1.5 rounded-full ${
                  step.status === 'completed' ? 'bg-green-100 text-green-600' :
                  step.status === 'active' ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  <step.icon className="h-3 w-3" />
                </div>
                <span className={`text-xs font-medium ${
                  step.status === 'active' ? 'text-blue-900' : 'text-gray-600'
                }`}>
                  {step.label}
                </span>
                {step.status === 'completed' && (
                  <CheckCircle className="h-3 w-3 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights Tabs */}
        <Tabs defaultValue="insights" className="space-y-3">
          <TabsList className="grid w-full grid-cols-2 h-8">
            <TabsTrigger value="insights" className="text-xs">AI Insights</TabsTrigger>
            <TabsTrigger value="chat" className="text-xs">AI Chat</TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="space-y-3">
            <div className="space-y-2">
              {aiSuggestions.map((suggestion, index) => (
                <Card key={index} className="border border-blue-200 bg-white/70">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{suggestion.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {suggestion.confidence}%
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">{suggestion.description}</p>
                    <div className="mt-2 flex items-center space-x-2">
                      {suggestion.type === 'classification' && <FileText className="h-3 w-3 text-blue-500" />}
                      {suggestion.type === 'analysis' && <Search className="h-3 w-3 text-purple-500" />}
                      {suggestion.type === 'market' && <TrendingUp className="h-3 w-3 text-green-500" />}
                      <span className="text-xs text-gray-500 capitalize">{suggestion.type}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-3">
            <div className="bg-white rounded-lg border border-blue-200 p-3 space-y-3 max-h-48 overflow-y-auto">
              {chatMessages.map((message, index) => (
                <div key={index} className="flex items-start space-x-2">
                  {message.type === 'ai' ? (
                    <div className="bg-blue-100 p-1.5 rounded-full">
                      <Bot className="h-3 w-3 text-blue-600" />
                    </div>
                  ) : (
                    <div className="bg-gray-100 p-1.5 rounded-full">
                      <MessageSquare className="h-3 w-3 text-gray-600" />
                    </div>
                  )}
                  <div className="flex-1">
                    <p className="text-xs text-gray-900">
                      {message.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex space-x-2">
              <Input
                placeholder="Ask the AI assistant..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 text-xs h-8"
              />
              <Button 
                size="sm" 
                onClick={handleSendMessage}
                disabled={!chatInput.trim()}
                className="h-8 px-3 text-xs"
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="text-xs h-7 px-2">
                <Lightbulb className="h-3 w-3 mr-1" />
                Suggest Claims
              </Button>
              <Button variant="outline" size="sm" className="text-xs h-7 px-2">
                <Search className="h-3 w-3 mr-1" />
                Prior Art
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Protection Score */}
        <Card className="border border-green-200 bg-green-50">
          <CardContent className="p-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-green-900 text-sm">IP Protection Score</h4>
                <p className="text-xs text-green-700">Strong patentability potential</p>
              </div>
              <div className="text-2xl font-bold text-green-600">87</div>
            </div>
            <div className="mt-2 flex items-center space-x-2">
              <Shield className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-700">Recommended for immediate filing</span>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default EnhancedAIAssistanceWidget;
