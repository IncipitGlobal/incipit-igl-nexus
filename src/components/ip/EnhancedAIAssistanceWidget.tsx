
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Bot
} from 'lucide-react';

const EnhancedAIAssistanceWidget: React.FC = () => {
  const [activeStep, setActiveStep] = useState('analysis');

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

  return (
    <Card className="h-full border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center text-xl font-bold">
          <div className="bg-blue-100 p-2 rounded-lg mr-3">
            <Bot className="h-6 w-6 text-blue-600" />
          </div>
          AI Assistant
          <Badge className="ml-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <Sparkles className="h-3 w-3 mr-1" />
            Premium
          </Badge>
        </CardTitle>
        <p className="text-gray-600">
          Intelligent guidance for optimal IP registration
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Workflow Progress */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 flex items-center">
            <Zap className="h-4 w-4 mr-2 text-blue-600" />
            Registration Workflow
          </h3>
          <div className="space-y-2">
            {workflowSteps.map((step) => (
              <div key={step.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/50 transition-colors">
                <div className={`p-1.5 rounded-full ${
                  step.status === 'completed' ? 'bg-green-100 text-green-600' :
                  step.status === 'active' ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  <step.icon className="h-4 w-4" />
                </div>
                <span className={`text-sm font-medium ${
                  step.status === 'active' ? 'text-blue-900' : 'text-gray-600'
                }`}>
                  {step.label}
                </span>
                {step.status === 'completed' && (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights Tabs */}
        <Tabs defaultValue="insights" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
            <TabsTrigger value="chat">AI Chat</TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="space-y-4">
            <div className="space-y-3">
              {aiSuggestions.map((suggestion, index) => (
                <Card key={index} className="border border-blue-200 bg-white/70">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{suggestion.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {suggestion.confidence}% confidence
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{suggestion.description}</p>
                    <div className="mt-2 flex items-center space-x-2">
                      {suggestion.type === 'classification' && <FileText className="h-4 w-4 text-blue-500" />}
                      {suggestion.type === 'analysis' && <Search className="h-4 w-4 text-purple-500" />}
                      {suggestion.type === 'market' && <TrendingUp className="h-4 w-4 text-green-500" />}
                      <span className="text-xs text-gray-500 capitalize">{suggestion.type}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-4">
            <div className="bg-white rounded-lg border border-blue-200 p-4 space-y-3">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    I've analyzed your IP submission. Based on the technical description, I recommend focusing on the novel algorithmic approach in your patent claims. Would you like me to suggest specific claim language?
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="text-xs">
                  <Lightbulb className="h-3 w-3 mr-1" />
                  Suggest Claims
                </Button>
                <Button variant="outline" size="sm" className="text-xs">
                  <Search className="h-3 w-3 mr-1" />
                  Prior Art
                </Button>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center">
                <MessageSquare className="h-4 w-4 mr-2" />
                Ask the AI Assistant
              </h4>
              <p className="text-sm text-blue-100 mb-3">
                Get expert guidance on patent strategy, claims optimization, and registration best practices.
              </p>
              <Button variant="secondary" size="sm" className="w-full">
                Start AI Conversation
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Protection Score */}
        <Card className="border border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-green-900">IP Protection Score</h4>
                <p className="text-sm text-green-700">Strong patentability potential</p>
              </div>
              <div className="text-3xl font-bold text-green-600">87</div>
            </div>
            <div className="mt-2 flex items-center space-x-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-xs text-green-700">Recommended for immediate filing</span>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default EnhancedAIAssistanceWidget;
