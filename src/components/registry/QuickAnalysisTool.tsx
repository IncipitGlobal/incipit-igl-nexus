
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Zap, 
  Upload, 
  BarChart3, 
  PieChart,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  Download,
  Share2,
  Target,
  Loader2,
  FileText,
  Image
} from 'lucide-react';

const QuickAnalysisTool: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file' | null>(null);

  const mockAnalysisData = {
    riskScore: 23,
    marketValue: '$187,500',
    similarityRisk: 'Low',
    registrationStatus: 'Valid',
    expiryDate: '2025-12-15',
    keyInsights: [
      'High uniqueness score (94%)',
      'Strong market demand in target sector',
      'Low legal risk assessment',
      'Recommended for licensing'
    ],
    technicalAnalysis: {
      innovationScore: 87,
      marketFit: 92,
      competitiveAdvantage: 78,
      commercialPotential: 85
    },
    recommendations: [
      'Consider immediate licensing opportunities',
      'Monitor similar applications in next 6 months',
      'Evaluate partnership potential with tech companies',
      'Strengthen patent protection in EU markets'
    ]
  };

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  const handleReset = () => {
    setAnalysisComplete(false);
    setUploadMethod(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getRiskColor = (risk: string) => {
    if (risk === 'Low') return 'text-green-600 bg-green-100';
    if (risk === 'Medium') return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  if (analysisComplete) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center text-xl font-bold">
              <div className="bg-orange-100 p-2 rounded-lg mr-3">
                <BarChart3 className="h-6 w-6 text-orange-600" />
              </div>
              Analysis Results
            </CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                New Analysis
              </Button>
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Complete
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Overall Risk Score */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Overall Risk Assessment</h3>
              <Badge className={getRiskColor(mockAnalysisData.similarityRisk)}>
                {mockAnalysisData.similarityRisk} Risk
              </Badge>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-orange-600">{mockAnalysisData.riskScore}%</div>
                <div className="text-sm text-gray-700">Risk Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{mockAnalysisData.marketValue}</div>
                <div className="text-sm text-gray-700">Est. Value</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">94%</div>
                <div className="text-sm text-gray-700">Uniqueness</div>
              </div>
            </div>
          </div>

          {/* Technical Analysis */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Technical Analysis</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(mockAnalysisData.technicalAnalysis).map(([key, value]) => (
                <div key={key} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <Badge className={getScoreColor(value)}>
                      {value}%
                    </Badge>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Insights */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">Key Insights</h3>
            <div className="space-y-2">
              {mockAnalysisData.keyInsights.map((insight, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 bg-blue-50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                  <span className="text-sm text-blue-900">{insight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">AI Recommendations</h3>
            <div className="space-y-2">
              {mockAnalysisData.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start space-x-2 p-3 border rounded-lg">
                  <Target className="h-4 w-4 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-4 border-t">
            <Button className="bg-orange-600 hover:bg-orange-700 flex-1">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button variant="outline" className="flex-1">
              <Share2 className="h-4 w-4 mr-2" />
              Share Analysis
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-xl font-bold">
            <div className="bg-orange-100 p-2 rounded-lg mr-3">
              <Zap className="h-6 w-6 text-orange-600" />
            </div>
            Quick Analysis Tool
          </CardTitle>
          <Badge className="bg-orange-100 text-orange-800">
            <Clock className="h-3 w-3 mr-1" />
            Instant Results
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">
          Get rapid insights and risk assessment for any IP certificate in seconds
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        {!isAnalyzing && !uploadMethod && (
          <>
            {/* Upload Methods */}
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900">Choose Analysis Method</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card 
                  className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-orange-300"
                  onClick={() => setUploadMethod('url')}
                >
                  <CardContent className="p-6 text-center">
                    <div className="bg-orange-100 p-3 rounded-full w-fit mx-auto mb-3">
                      <FileText className="h-8 w-8 text-orange-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 mb-2">Certificate URL/ID</h4>
                    <p className="text-sm text-gray-600">
                      Enter certificate ID or URL for instant analysis
                    </p>
                  </CardContent>
                </Card>

                <Card 
                  className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-orange-300"
                  onClick={() => setUploadMethod('file')}
                >
                  <CardContent className="p-6 text-center">
                    <div className="bg-orange-100 p-3 rounded-full w-fit mx-auto mb-3">
                      <Upload className="h-8 w-8 text-orange-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 mb-2">Upload Document</h4>
                    <p className="text-sm text-gray-600">
                      Upload certificate image or PDF file
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Analysis Features */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h3 className="font-medium text-orange-900 mb-3">Analysis Includes</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-800">Risk Assessment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <PieChart className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-800">Market Valuation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-800">Similarity Check</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-orange-600" />
                  <span className="text-orange-800">AI Recommendations</span>
                </div>
              </div>
            </div>
          </>
        )}

        {uploadMethod === 'url' && !isAnalyzing && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setUploadMethod(null)}>
                ← Back
              </Button>
              <h3 className="font-medium text-gray-900">Enter Certificate Information</h3>
            </div>
            <div className="space-y-3">
              <Input
                placeholder="Enter certificate ID (e.g., CERT-A7F9D2E8B5C3)"
                className="text-center font-mono"
              />
              <p className="text-sm text-gray-600 text-center">
                Or paste certificate URL from any registry
              </p>
              <Button 
                onClick={handleStartAnalysis}
                className="w-full bg-orange-600 hover:bg-orange-700"
              >
                <Zap className="h-4 w-4 mr-2" />
                Start Analysis
              </Button>
            </div>
          </div>
        )}

        {uploadMethod === 'file' && !isAnalyzing && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setUploadMethod(null)}>
                ← Back
              </Button>
              <h3 className="font-medium text-gray-900">Upload Certificate</h3>
            </div>
            <div className="border-2 border-dashed border-orange-300 rounded-lg p-8 text-center hover:border-orange-400 transition-colors cursor-pointer">
              <div className="bg-orange-100 p-3 rounded-full w-fit mx-auto mb-3">
                <Image className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="font-medium text-gray-900 mb-2">Drop files here or click to browse</h4>
              <p className="text-sm text-gray-600 mb-4">
                Supports PDF, JPG, PNG files up to 10MB
              </p>
              <Button 
                onClick={handleStartAnalysis}
                className="bg-orange-600 hover:bg-orange-700"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload & Analyze
              </Button>
            </div>
          </div>
        )}

        {isAnalyzing && (
          <div className="text-center py-8">
            <div className="bg-orange-100 p-4 rounded-full w-fit mx-auto mb-4">
              <Loader2 className="h-12 w-12 text-orange-600 animate-spin" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Analyzing Certificate...</h3>
            <p className="text-sm text-gray-600 mb-4">
              Our AI is performing comprehensive analysis including risk assessment, 
              market valuation, and similarity checks.
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Certificate validation complete</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Similarity analysis in progress</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin text-orange-600" />
                <span>Generating recommendations...</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QuickAnalysisTool;
