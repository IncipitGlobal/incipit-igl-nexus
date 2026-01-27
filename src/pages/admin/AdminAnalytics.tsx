import React from 'react';
import { AdminAIAnalytics } from '@/components/admin/AdminAIAnalytics';
import { RealTimeMetricsDashboard } from '@/components/admin/RealTimeMetricsDashboard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3, Brain, Activity } from 'lucide-react';

const AdminAnalytics: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="realtime" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="realtime" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Real-Time Metrics
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              AI Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="realtime">
            <RealTimeMetricsDashboard />
          </TabsContent>

          <TabsContent value="ai-insights">
            <AdminAIAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminAnalytics;
