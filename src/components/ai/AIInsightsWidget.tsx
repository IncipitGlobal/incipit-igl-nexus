
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';

interface AIInsightsWidgetProps {
  insights: any;
}

const AIInsightsWidget: React.FC<AIInsightsWidgetProps> = ({ insights }) => {
  if (!insights) {
    return null;
  }

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-blue-900">
          <Brain className="h-5 w-5 mr-2" />
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <DollarSign className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-sm font-medium text-gray-600">Portfolio Value</span>
            </div>
            <div className="text-lg font-bold text-green-700">
              ${insights.portfolioValue?.toLocaleString() || '0'}
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingUp className="h-4 w-4 text-blue-600 mr-1" />
              <span className="text-sm font-medium text-gray-600">Growth</span>
            </div>
            <div className="text-lg font-bold text-blue-700">
              +{insights.growthPotential || 0}%
            </div>
          </div>
        </div>

        {insights.infringementAlerts > 0 && (
          <div className="flex items-center p-2 bg-red-50 rounded-lg border border-red-200">
            <AlertTriangle className="h-4 w-4 text-red-500 mr-2" />
            <span className="text-sm text-red-700">
              {insights.infringementAlerts} infringement alert{insights.infringementAlerts > 1 ? 's' : ''}
            </span>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">Top Recommendations:</h4>
          {insights.recommendations?.slice(0, 2).map((rec: string, index: number) => (
            <div key={index} className="flex items-start space-x-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
              <p className="text-xs text-gray-600">{rec}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-blue-200">
          <Badge className="bg-blue-100 text-blue-800 text-xs">
            Last updated: {new Date().toLocaleDateString()}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIInsightsWidget;
