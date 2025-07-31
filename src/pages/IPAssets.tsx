
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { PDFService } from '@/services/pdfService';
import { 
  Search, 
  Filter, 
  FileText,
  Download,
  Plus,
  Grid,
  List,
  Award,
  CheckCircle,
  Clock,
  Eye,
  Calendar,
  Shield,
  AlertTriangle,
  Globe,
  Settings,
  Brain,
  TrendingUp,
  Bell,
  DollarSign,
  Zap,
  BarChart3,
  RefreshCw,
  Star
} from 'lucide-react';
import EnhancedCertificateView from '@/components/certificates/EnhancedCertificateView';
import MintingProcess from '@/components/certificates/MintingProcess';
import CertificateCardGridView from '@/components/certificates/CertificateCardGridView';
import CertificateCardListView from '@/components/certificates/CertificateCardListView';
import AIPortfolioDashboard from '@/components/ai/AIPortfolioDashboard';
import InfringementMonitor from '@/components/ai/InfringementMonitor';
import AIInsightsWidget from '@/components/ai/AIInsightsWidget';
import { countries } from '@/data/countries';

const IPAssets: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const [showCertificateView, setShowCertificateView] = useState(false);
  const [showMintingProcess, setShowMintingProcess] = useState(false);
  const [certificateToMint, setCertificateToMint] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('certificates');
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  // Enhanced mock data with additional information fields
  const certificates = [
    {
      id: '1',
      title: 'Logo Design Copyright',
      type: 'Copyright',
      status: 'minted',
      filedDate: '2024-01-15',
      approvedDate: '2024-01-20',
      mintedDate: '2024-01-22',
      certificateNumber: 'CR-2024-001',
      description: 'Original logo design for tech startup featuring modern minimalist aesthetics',
      categories: ['Technology', 'Corporate'],
      country: 'United States',
      applicant: 'John Doe',
      validUntil: '2025-01-22',
      verificationHash: 'CERT-A7F9D2E8B5C3',
      digitalSignature: 'SIG-9F2E8D5A7B3C6E9F',
      qrCode: 'https://certiflow.com/verify/1',
      ipImage: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop',
      brandGuidelines: 'Our brand represents innovation and simplicity. The logo should always be displayed with adequate white space and never be stretched or distorted. Primary colors are blue (#0066CC) and white (#FFFFFF). Typography should use Inter font family for digital applications.',
      usageExamples: 'Approved for use on company websites, business cards, letterheads, social media profiles, and mobile applications. Can be used on merchandise with prior approval. Not approved for use by third parties without licensing agreement.',
      usageExampleImages: [
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop'
      ],
      licensingConditions: 'Commercial use requires written permission. Attribution required for non-commercial use. No derivatives allowed without explicit consent. License fee: $500 for commercial use per year.'
    },
    {
      id: '2',
      title: 'Software Patent Application',
      type: 'Creative Assets',
      status: 'approved',
      filedDate: '2024-01-10',
      approvedDate: '2024-01-25',
      certificateNumber: 'CA-2024-002',
      description: 'AI-powered data analysis algorithm for financial markets',
      categories: ['Technology'],
      country: 'Canada',
      applicant: 'Jane Smith',
      verificationHash: 'CERT-B8G0E3F9C6D4',
      digitalSignature: 'SIG-8G0E3F9C6D4A7E2B',
      brandGuidelines: 'Algorithm documentation must maintain consistent formatting and technical accuracy. All implementations should follow established coding standards.',
      usageExamples: 'Suitable for financial institutions, trading platforms, and research applications. Must comply with financial regulations in deployment regions.',
      licensingConditions: 'Enterprise license available. Academic use permitted with attribution. Commercial deployment requires royalty agreement.'
    },
    {
      id: '3',
      title: 'Brand Trademark',
      type: 'Trademark',
      status: 'under_review',
      filedDate: '2024-01-08',
      certificateNumber: 'TM-2024-003',
      description: 'Company brand name and slogan for retail fashion',
      categories: ['Fashion', 'Lifestyle'],
      country: 'United Kingdom',
      applicant: 'Fashion Co Ltd',
      brandGuidelines: 'Brand should convey elegance and sustainability. Color palette focuses on earth tones. Logo must never be displayed smaller than 20px in digital formats.',
      licensingConditions: 'Trademark protection covers retail clothing, accessories, and related fashion items. Licensing available for approved partners only.'
    },
    {
      id: '4',
      title: 'Mobile App UI Design',
      type: 'Creative Assets',
      status: 'submitted',
      filedDate: '2024-01-05',
      certificateNumber: 'CA-2024-004',
      description: 'Unique user interface design for mobile application',
      categories: ['Technology', 'Gaming'],
      country: 'Germany',
      applicant: 'UI Designer GmbH',
      ipImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      usageExamples: 'Design elements approved for mobile gaming applications, productivity apps, and educational software. Color scheme and iconography are trademarked.',
      licensingConditions: 'UI components available for licensing to software developers. Revenue sharing model applies for commercial applications.'
    }
  ];

  const categories = ['Corporate', 'Entertainment', 'Fashion', 'Gaming', 'Lifestyle', 'Publishing', 'Sports', 'Technology'].sort();

  useEffect(() => {
    // Load AI insights on component mount
    loadAIInsights();
  }, []);

  const loadAIInsights = async () => {
    setIsLoadingAI(true);
    try {
      // Simulate AI analysis
      setTimeout(() => {
        setAiInsights({
          portfolioValue: 125000,
          growthPotential: 35,
          riskScore: 15,
          recommendations: [
            'Consider trademark protection for your brand assets',
            'Explore licensing opportunities in the gaming sector',
            'Monitor for potential infringement on logo designs'
          ],
          infringementAlerts: 2,
          renewalReminders: 1
        });
        setIsLoadingAI(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to load AI insights:', error);
      setIsLoadingAI(false);
    }
  };

  const handleViewCertificate = (certificate: any) => {
    const enhancedCertificate = {
      ...certificate,
      issuedDate: certificate.mintedDate || certificate.approvedDate || certificate.filedDate,
      validUntil: certificate.validUntil || '2025-12-31'
    };
    setSelectedCertificate(enhancedCertificate);
    setShowCertificateView(true);
  };

  const handleManageCertificate = (certificate: any) => {
    const formRoutes = {
      'Copyright': '/dashboard/ip-management/create?type=copyright',
      'Trademark': '/dashboard/ip-management/create?type=trademark',
      'Creative Assets': '/dashboard/ip-management/create?type=creative-assets'
    };
    
    const route = formRoutes[certificate.type as keyof typeof formRoutes];
    if (route) {
      navigate(`${route}&edit=${certificate.id}`);
    } else {
      navigate('/dashboard/ip-management/create');
    }
  };

  const handleMintCertificate = (certificate: any) => {
    setCertificateToMint(certificate);
    setShowMintingProcess(true);
  };

  const handleMintingComplete = (certificateData: any) => {
    setShowMintingProcess(false);
    setCertificateToMint(null);
    toast({
      title: "Certificate Minted!",
      description: "Your certificate has been successfully minted and is now available for download.",
    });
  };

  const handleMintingError = (error: string) => {
    setShowMintingProcess(false);
    setCertificateToMint(null);
  };

  const handleDownload = async (certificate: any) => {
    try {
      toast({
        title: "Generating PDF",
        description: `Creating PDF for certificate ${certificate.certificateNumber}...`,
      });

      await PDFService.generateCertificatePDF(certificate);
      
      toast({
        title: "Download Complete",
        description: `Certificate ${certificate.certificateNumber} has been downloaded successfully.`,
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Download Failed",
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleBulkExport = async () => {
    try {
      toast({
        title: "Generating Portfolio Report",
        description: "Creating comprehensive portfolio PDF...",
      });

      await PDFService.generatePortfolioPDF(filteredCertificates);
      
      toast({
        title: "Export Complete",
        description: "Your portfolio report has been downloaded successfully.",
      });
    } catch (error) {
      console.error('Error generating portfolio PDF:', error);
      toast({
        title: "Export Failed",
        description: "There was an error generating the portfolio report. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleRegisterNewIP = () => {
    navigate('/dashboard/ip-management/create');
  };

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
    const matchesType = typeFilter === 'all' || cert.type === typeFilter;
    const matchesCountry = countryFilter === 'all' || cert.country === countryFilter;
    const matchesCategory = categoryFilter === 'all' || cert.categories.includes(categoryFilter);
    return matchesSearch && matchesStatus && matchesType && matchesCountry && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'type':
        return a.type.localeCompare(b.type);
      case 'status':
        return a.status.localeCompare(b.status);
      case 'country':
        return a.country.localeCompare(b.country);
      default:
        return new Date(b.filedDate).getTime() - new Date(a.filedDate).getTime();
    }
  });

  const getStatusStats = () => {
    return {
      total: certificates.length,
      submitted: certificates.filter(c => c.status === 'submitted').length,
      under_review: certificates.filter(c => c.status === 'under_review').length,
      approved: certificates.filter(c => c.status === 'approved').length,
      minted: certificates.filter(c => c.status === 'minted').length,
      rejected: certificates.filter(c => c.status === 'rejected').length
    };
  };

  const stats = getStatusStats();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My IP Assets</h1>
          <p className="text-gray-600 mt-1">
            Manage and track all your intellectual property registrations ({certificates.length} total)
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" onClick={handleBulkExport}>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={handleRegisterNewIP}>
            <Plus className="h-4 w-4 mr-2" />
            Register New IP
          </Button>
        </div>
      </div>

      {/* AI Insights Banner */}
      {aiInsights && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Brain className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Portfolio Insights</h3>
                  <p className="text-sm text-gray-600">Portfolio Value: ${aiInsights.portfolioValue.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">{aiInsights.growthPotential}%</div>
                  <div className="text-xs text-gray-500">Growth Potential</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-orange-600">{aiInsights.infringementAlerts}</div>
                  <div className="text-xs text-gray-500">Alerts</div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setActiveTab('ai-insights')}
                >
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="certificates" className="space-y-6">
          {/* Statistics Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
                <div className="text-sm text-gray-600">Total</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.submitted}</div>
                <div className="text-sm text-gray-600">Submitted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.under_review}</div>
                <div className="text-sm text-gray-600">Under Review</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.approved}</div>
                <div className="text-sm text-gray-600">Approved</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{stats.minted}</div>
                <div className="text-sm text-gray-600">Minted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
                <div className="text-sm text-gray-600">Rejected</div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Filters */}
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
                <div className="relative lg:col-span-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search certificates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="submitted">Submitted</SelectItem>
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="minted">Minted</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Copyright">Copyright</SelectItem>
                    <SelectItem value="Trademark">Trademark</SelectItem>
                    <SelectItem value="Creative Assets">Creative Assets</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={countryFilter} onValueChange={setCountryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px]">
                    <SelectItem value="all">All Countries</SelectItem>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex space-x-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">Date Filed</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="type">Type</SelectItem>
                      <SelectItem value="status">Status</SelectItem>
                      <SelectItem value="country">Country</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div className="flex space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-600">
                  Showing {filteredCertificates.length} of {certificates.length} certificates
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Certificates Display */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCertificates.map((certificate) => (
                <CertificateCardGridView
                  key={certificate.id}
                  certificate={certificate}
                  onViewCertificate={handleViewCertificate}
                  onMintCertificate={handleMintCertificate}
                  onDownload={handleDownload}
                  onManage={handleManageCertificate}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCertificates.map((certificate) => (
                <CertificateCardListView
                  key={certificate.id}
                  certificate={certificate}
                  onViewCertificate={handleViewCertificate}
                  onMintCertificate={handleMintCertificate}
                  onDownload={handleDownload}
                  onManage={handleManageCertificate}
                />
              ))}
            </div>
          )}

          {filteredCertificates.length === 0 && (
            <Card>
              <CardContent className="p-8 md:p-12 text-center">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' || countryFilter !== 'all' || categoryFilter !== 'all'
                    ? 'Try adjusting your search criteria'
                    : 'You haven\'t registered any intellectual property yet'
                  }
                </p>
                <Button onClick={handleRegisterNewIP}>Register Your First IP</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="ai-insights">
          <AIPortfolioDashboard 
            certificates={certificates}
            insights={aiInsights}
            isLoading={isLoadingAI}
            onRefresh={loadAIInsights}
          />
        </TabsContent>

        <TabsContent value="monitoring">
          <InfringementMonitor certificates={certificates} />
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Portfolio Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Total Portfolio Value</span>
                    <span className="font-bold text-green-600">$125,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Monthly Growth</span>
                    <span className="font-bold text-blue-600">+12.5%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Licensing Revenue</span>
                    <span className="font-bold text-purple-600">$8,450</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="h-5 w-5 mr-2" />
                  Market Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900">Gaming Sector</h4>
                    <p className="text-sm text-blue-700">High demand for UI designs</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-900">Fashion Industry</h4>
                    <p className="text-sm text-green-700">Trademark licensing opportunities</p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-900">Tech Startups</h4>
                    <p className="text-sm text-purple-700">Logo design demand growing</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Certificate View Dialog */}
      <Dialog open={showCertificateView} onOpenChange={setShowCertificateView}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Certificate Details</DialogTitle>
          </DialogHeader>
          {selectedCertificate && (
            <EnhancedCertificateView certificate={selectedCertificate} isPreview />
          )}
        </DialogContent>
      </Dialog>

      {/* Minting Process Dialog */}
      <Dialog open={showMintingProcess} onOpenChange={setShowMintingProcess}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Minting Certificate</DialogTitle>
          </DialogHeader>
          {certificateToMint && (
            <MintingProcess
              certificateId={certificateToMint.id}
              onMintingComplete={handleMintingComplete}
              onError={handleMintingError}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default IPAssets;
