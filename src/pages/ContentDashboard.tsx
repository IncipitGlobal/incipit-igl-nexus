import React from 'react';
import { ContentAgent } from '@/components/content/ContentAgent';

const ContentDashboard: React.FC = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Content Agent</h1>
        <p className="text-muted-foreground mt-2">
          AI-powered content creation and publishing for licensing industry
        </p>
      </div>
      <ContentAgent />
    </div>
  );
};

export default ContentDashboard;
