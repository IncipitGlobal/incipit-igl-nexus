
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Eye, 
  Calendar,
  User,
  FileText,
  Shield,
  Globe,
  Tag,
  TrendingUp,
  Award,
  Copyright,
  Plus,
  Hash,
  Grid3X3,
  List,
  Sparkles,
  Brain,
  Zap,
  Filter,
  ScanLine,
  CheckCircle2,
  XCircle,
  Download
} from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import CertificateVerificationModal from '@/components/verification/CertificateVerificationModal';
import RegistryCertificateModal from '@/components/registry/RegistryCertificateModal';
import IPActionsButtons from '@/components/registry/IPActionsButtons';
import AdvancedSearchModal from '@/components/registry/AdvancedSearchModal';
import AISimilarIPs from '@/components/registry/AISimilarIPs';
import SmartRecommendations from '@/components/registry/SmartRecommendations';

interface IPRegistryContentProps {
  isDashboard: boolean;
}

const IPRegistryContent: React.FC<IPRegistryContentProps> = ({ isDashboard }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [hashSearchTerm, setHashSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isHashVerifying, setIsHashVerifying] = useState(false);
  const [hashVerificationResult, setHashVerificationResult] = useState<any>(null);
  
  // Modal states
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [verificationCertificateId, setVerificationCertificateId] = useState('');
  const [verificationCertificateTitle, setVerificationCertificateTitle] = useState('');
  const [showAdvancedSearchModal, setShowAdvancedSearchModal] = useState(false);
  const [showAISimilarModal, setShowAISimilarModal] = useState(false);
  const [showSmartRecsModal, setShowSmartRecsModal] = useState(false);

  // Mock registry data
  const publicCertificates = [
    {
      id: '1',
      title: 'Revolutionary Mobile App Interface',
      type: 'Creative Assets',
      owner: 'TechCorp Inc.',
      country: 'United States',
      categories: ['Technology', 'Corporate'],
      certificateNumber: 'CA-2024-001',
      mintedDate: '2024-01-20',
      description: 'Innovative user interface design for mobile productivity applications',
      verified: true,
      digitalSignature: 'SHA256:a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6',
      verificationHash: 'CERT-A7F9D2E8B5C3',
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'
    },
    {
      id: '2',
      title: 'Brand Logo Design for EcoTech',
      type: 'Copyright',
      owner: 'Design Studio LLC',
      country: 'Canada',
      categories: ['Technology', 'Corporate'],
      certificateNumber: 'CR-2024-005',
      mintedDate: '2024-01-18',
      description: 'Original logo design featuring modern minimalist aesthetics for sustainable technology company',
      verified: true,
      digitalSignature: 'SHA256:b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a1',
      verificationHash: 'CERT-B8G0E3F9C6D4',
      thumbnail: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop'
    },
    {
      id: '3',
      title: 'CloudSync Brand Identity',
      type: 'Trademark',
      owner: 'CloudSync Technologies',
      country: 'United Kingdom',
      categories: ['Technology'],
      certificateNumber: 'TM-2024-008',
      mintedDate: '2024-01-12',
      description: 'Comprehensive brand identity including name, logo, and associated marketing materials',
      verified: true,
      digitalSignature: 'SHA256:c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a1b2',
      verificationHash: 'CERT-C9H1F4G0D7E5',
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop'
    },
    {
      id: '4',
      title: 'Gaming Character Design Collection',
      type: 'Creative Assets',
      owner: 'GameDev Studios',
      country: 'Japan',
      categories: ['Gaming', 'Entertainment'],
      certificateNumber: 'CA-2024-012',
      mintedDate: '2024-01-15',
      description: 'Original character designs for upcoming fantasy role-playing game',
      verified: true,
      digitalSignature: 'SHA256:d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a1b2c3',
      verificationHash: 'CERT-D0I2G5H1E8F6',
      thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop'
    }
  ];

  const countries = ['United States', 'Canada', 'United Kingdom', 'Japan', 'Germany', 'France', 'Australia'].sort();
  const categories = ['Corporate', 'Entertainment', 'Fashion', 'Gaming', 'Lifestyle', 'Publishing', 'Sports', 'Technology'].sort();

  const handleHashVerification = async () => {
    if (!hashSearchTerm.trim()) return;
    
    setIsHashVerifying(true);
    
    setTimeout(() => {
      const foundCertificate = publicCertificates.find(
        cert => 
          cert.digitalSignature.includes(hashSearchTerm) || 
          cert.verificationHash.includes(hashSearchTerm.toUpperCase()) ||
          cert.certificateNumber.includes(hashSearchTerm.toUpperCase())
      );
      
      if (foundCertificate) {
        setHashVerificationResult({
          found: true,
          certificate: foundCertificate,
          verified: true
        });
      } else {
        setHashVerificationResult({
          found: false,
          verified: false
        });
      }
      setIsHashVerifying(false);
    }, 1500);
  };

  const handleViewDetails = (certificate: any) => {
    setSelectedCertificate(certificate);
    setShowCertificateModal(true);
  };

  const handleVerifyCertificate = (certificate: any) => {
    setVerificationCertificateId(certificate.certificateNumber);
    setVerificationCertificateTitle(certificate.title);
    setShowVerificationModal(true);
  };

  const handleVerifyFromModal = (certificate: any) => {
    setShowCertificateModal(false);
    setTimeout(() => {
      setVerificationCertificateId(certificate.certificateNumber);
      setVerificationCertificateTitle(certificate.title);
      setShowVerificationModal(true);
    }, 200);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Copyright': return <Copyright className="h-4 w-4" />;
      case 'Trademark': return <Hash className="h-4 w-4" />;
      case 'Creative Assets': return <Award className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Copyright': return 'bg-purple-100 text-purple-800';
      case 'Trademark': return 'bg-orange-100 text-orange-800';
      case 'Creative Assets': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCertificates = publicCertificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.certificateNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || cert.type === typeFilter;
    const matchesCountry = countryFilter === 'all' || cert.country === countryFilter;
    const matchesCategory = categoryFilter === 'all' || cert.categories.includes(categoryFilter);
    return matchesSearch && matchesType && matchesCountry && matchesCategory;
  });

  const stats = {
    totalCopyrights: publicCertificates.filter(c => c.type === 'Copyright').length,
    totalCreativeAssets: publicCertificates.filter(c => c.type === 'Creative Assets').length,
    totalTrademarks: publicCertificates.filter(c => c.type === 'Trademark').length,
    totalRegistrations: publicCertificates.length
  };

  // Different styling based on dashboard context
  const containerClass = isDashboard 
    ? "space-y-6" 
    : "min-h-screen bg-gray-50";
  
  const heroClass = isDashboard 
    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8" 
    : "bg-gradient-to-r from-blue-600 to-purple-600 text-white";

  const contentClass = isDashboard 
    ? "space-y-6" 
    : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8";

  const renderCertificateCard = (certificate: any, index: number) => {
    const animationDelay = `${index * 0.1}s`;
    
    if (viewMode === 'grid') {
      return (
        <Card 
          key={certificate.id} 
          className="hover:shadow-lg transition-all duration-300 animate-fade-in hover:scale-105"
          style={{ animationDelay }}
        >
          <CardContent className="p-4">
            <div className="aspect-video mb-3 bg-gray-100 rounded overflow-hidden">
              <img 
                src={certificate.thumbnail} 
                alt={certificate.title}
                className="w-full h-full object-cover transition-transform hover:scale-110"
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm line-clamp-2">{certificate.title}</h3>
              <p className="text-xs text-gray-600">{certificate.owner}</p>
              <div className="flex items-center justify-between">
                <Badge className={getTypeColor(certificate.type)} variant="secondary">
                  {getTypeIcon(certificate.type)}
                  <span className="ml-1 text-xs">{certificate.type}</span>
                </Badge>
                {certificate.verified && (
                  <Badge className="bg-green-100 text-green-800 text-xs">
                    <Shield className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <div className="mt-2">
                <IPActionsButtons certificate={certificate} />
              </div>
            </div>
          </CardContent>
        </Card>
      );
    } else {
      return (
        <Card 
          key={certificate.id} 
          className="hover:shadow-lg transition-all duration-300 animate-fade-in"
          style={{ animationDelay }}
        >
          <CardContent className="p-6">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-32 h-24 bg-gray-200 rounded-lg overflow-hidden">
                  <img 
                    src={certificate.thumbnail} 
                    alt={certificate.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                  />
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{certificate.title}</h3>
                  <Badge className={getTypeColor(certificate.type)}>
                    {getTypeIcon(certificate.type)}
                    <span className="ml-1">{certificate.type}</span>
                  </Badge>
                  {certificate.verified && (
                    <Badge className="bg-green-100 text-green-800">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                
                <p className="text-gray-600 mb-4">{certificate.description}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Owner:</span>
                    <p className="text-gray-600 flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {certificate.owner}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Certificate #:</span>
                    <p className="text-gray-600 font-mono text-xs">{certificate.certificateNumber}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Country:</span>
                    <p className="text-gray-600 flex items-center">
                      <Globe className="h-3 w-3 mr-1" />
                      {certificate.country}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Registered:</span>
                    <p className="text-gray-600 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {certificate.mintedDate}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Categories:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {certificate.categories.map((category) => (
                        <Badge key={category} variant="outline" className="text-xs">
                          <Tag className="h-2 w-2 mr-1" />
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <IPActionsButtons certificate={certificate} />
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }
  };

  return (
    <div className={containerClass}>
      {/* Hero Section */}
      <div className={heroClass}>
        <div className={isDashboard ? "" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"}>
          <div className="text-center mb-8">
            <h1 className={`font-bold mb-6 animate-fade-in ${isDashboard ? 'text-3xl' : 'text-5xl'}`}>
              Global IP Registry
            </h1>
            <p className={`text-blue-100 max-w-3xl mx-auto mb-8 animate-fade-in ${isDashboard ? 'text-base' : 'text-xl'}`} style={{ animationDelay: '0.2s' }}>
              Search and verify intellectual property certificates from around the world. 
              All entries are digitally signed and publicly accessible for verification.
            </p>
            
            {/* Statistics */}
            <div className={`grid gap-6 mt-8 ${isDashboard ? 'grid-cols-4 text-sm' : 'grid-cols-2 md:grid-cols-4'}`}>
              {[
                { icon: Copyright, value: stats.totalCopyrights, label: 'Copyrights', color: 'purple-300' },
                { icon: Award, value: stats.totalCreativeAssets, label: 'Creative Assets', color: 'green-300' },
                { icon: Hash, value: stats.totalTrademarks, label: 'Trademarks', color: 'orange-300' },
                { icon: TrendingUp, value: stats.totalRegistrations, label: 'Total Registered', color: 'cyan-300' }
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`bg-white/10 rounded-lg backdrop-blur-sm animate-scale-in hover:scale-105 transition-transform ${isDashboard ? 'p-4' : 'p-6'}`}
                  style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                >
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className={`text-${stat.color} ${isDashboard ? 'h-6 w-6' : 'h-8 w-8'}`} />
                  </div>
                  <div className={`font-bold ${isDashboard ? 'text-xl' : 'text-3xl'}`}>{stat.value}</div>
                  <div className={`text-blue-200 ${isDashboard ? 'text-xs' : 'text-sm'}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {!isDashboard && (
            <div className="text-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 animate-bounce">
                <Plus className="h-5 w-5 mr-2" />
                Register Your IP
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className={contentClass}>
        {/* Advanced Search */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Advanced Search & AI Discovery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Main Search */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    placeholder="Search by title, description, owner, or certificate number..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 h-12 text-lg"
                  />
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Copyright">Copyright</SelectItem>
                    <SelectItem value="Trademark">Trademark</SelectItem>
                    <SelectItem value="Creative Assets">Creative Assets</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={countryFilter} onValueChange={setCountryFilter}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Countries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Countries</SelectItem>
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="All Categories" />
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
              </div>

              {/* Hash/Signature Verification */}
              <Card className="border-blue-200 bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-blue-800">
                      <ScanLine className="h-5 w-5" />
                      <span className="font-medium">Hash/Signature Verification</span>
                    </div>
                    <div className="flex-1 flex space-x-2">
                      <Input
                        placeholder="Enter hash code, digital signature, or certificate number..."
                        value={hashSearchTerm}
                        onChange={(e) => setHashSearchTerm(e.target.value)}
                        className="flex-1"
                        onKeyPress={(e) => e.key === 'Enter' && handleHashVerification()}
                      />
                      <Button 
                        onClick={handleHashVerification}
                        disabled={isHashVerifying || !hashSearchTerm.trim()}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isHashVerifying ? (
                          <>
                            <ScanLine className="h-4 w-4 mr-2 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <Shield className="h-4 w-4 mr-2" />
                            Verify
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  
                  {hashVerificationResult && (
                    <div className={`mt-4 p-3 rounded-lg ${hashVerificationResult.found ? 'bg-green-100 border border-green-200' : 'bg-red-100 border border-red-200'}`}>
                      {hashVerificationResult.found ? (
                        <div className="flex items-center space-x-2 text-green-800">
                          <CheckCircle2 className="h-5 w-5" />
                          <span className="font-medium">Certificate Found: {hashVerificationResult.certificate.title}</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2 text-red-800">
                          <XCircle className="h-5 w-5" />
                          <span className="font-medium">No matching certificate found</span>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* AI-Powered Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card 
                  className="border-purple-200 bg-purple-50 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setShowAISimilarModal(true)}
                >
                  <CardContent className="p-4 text-center">
                    <Brain className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="font-medium text-purple-900">AI Similar IPs</h4>
                    <p className="text-sm text-purple-700">Find similar intellectual properties</p>
                  </CardContent>
                </Card>
                
                <Card 
                  className="border-green-200 bg-green-50 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setShowSmartRecsModal(true)}
                >
                  <CardContent className="p-4 text-center">
                    <Sparkles className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-medium text-green-900">Smart Recommendations</h4>
                    <p className="text-sm text-green-700">Discover trending categories</p>
                  </CardContent>
                </Card>
                
                <Card className="border-orange-200 bg-orange-50 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setShowAdvancedSearchModal(true)}>
                  <CardContent className="p-4 text-center">
                    <Zap className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <h4 className="font-medium text-orange-900">Advanced Search</h4>
                    <p className="text-sm text-orange-700">AI-powered search filters</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary and View Toggle */}
        <div className="flex justify-between items-center animate-fade-in">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Registry Results</h2>
            <p className="text-gray-600">
              Found {filteredCertificates.length} verified certificates
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="transition-all"
              >
                <Grid3X3 className="h-4 w-4 mr-1" />
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="transition-all"
              >
                <List className="h-4 w-4 mr-1" />
                List
              </Button>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Results
            </Button>
          </div>
        </div>

        {/* Main Results */}
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
          : 'space-y-6'
        }>
          {filteredCertificates.map((certificate, index) => renderCertificateCard(certificate, index))}
        </div>

        {filteredCertificates.length === 0 && (
          <Card className="animate-fade-in">
            <CardContent className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No certificates found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search criteria or browse all certificates
              </p>
              <Button variant="outline" onClick={() => {
                setSearchTerm(''); 
                setTypeFilter('all');
                setCountryFilter('all');
                setCategoryFilter('all');
                setHashSearchTerm('');
                setHashVerificationResult(null);
              }}>
                Show All Certificates
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Promotional Section - Only show on public pages */}
        {!isDashboard && (
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 animate-fade-in">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Protect Your Intellectual Property Today
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join thousands of creators and businesses who trust our platform to protect their valuable intellectual property. 
                Get started with our free tier and secure your creative works with blockchain-verified certificates.
              </p>
              <div className="flex justify-center space-x-4">
                <Button size="lg" className="animate-pulse" onClick={() => navigate('/register')}>
                  <Plus className="h-5 w-5 mr-2" />
                  Register Your IP
                </Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/features')}>
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Modals */}
      <RegistryCertificateModal
        isOpen={showCertificateModal}
        onClose={() => setShowCertificateModal(false)}
        certificate={selectedCertificate}
        onVerify={handleVerifyFromModal}
      />

      <CertificateVerificationModal
        isOpen={showVerificationModal}
        onClose={() => setShowVerificationModal(false)}
        certificateId={verificationCertificateId}
        certificateTitle={verificationCertificateTitle}
      />
      
      <AdvancedSearchModal
        isOpen={showAdvancedSearchModal}
        onClose={() => setShowAdvancedSearchModal(false)}
      />

      {/* AI Features Modals - Full page overlays */}
      {showAISimilarModal && (
        <Dialog open={showAISimilarModal} onOpenChange={setShowAISimilarModal}>
          <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
            <AISimilarIPs />
          </DialogContent>
        </Dialog>
      )}

      {showSmartRecsModal && (
        <Dialog open={showSmartRecsModal} onOpenChange={setShowSmartRecsModal}>
          <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
            <SmartRecommendations />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default IPRegistryContent;
