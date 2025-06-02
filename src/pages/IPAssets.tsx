import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Grid2X2, 
  LayoutList, 
  Plus, 
  MoreHorizontal, 
  FileText,
  User,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Calendar,
  Shield,
  AlertTriangle,
  Globe,
  Tag,
  Brain,
  TrendingUp,
  Bell,
  DollarSign,
  Zap,
  BarChart3,
  RefreshCw,
  Target,
  Award,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUser } from "@/contexts/UserContext";
import { IPClaimModal } from "@/components/ip-assets/IPClaimModal";

// Mock data for certificates with IP assets structure
const mockCertificates = [
  {
    id: 1,
    name: "Brand Logo Design",
    title: "Brand Logo Design",
    type: "Business IP",
    status: "minted",
    thumbnail: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-15",
    filedDate: "2023-09-15",
    approvedDate: "2023-09-20",
    mintedDate: "2023-09-22",
    certificateNumber: "CR-2024-001",
    description: "Original logo design for tech startup featuring modern minimalist aesthetics",
    categories: ["Technology", "Corporate"],
    country: "United States",
    applicant: "John Doe",
    validUntil: "2025-01-22",
    verificationHash: "CERT-A7F9D2E8B5C3",
  },
  {
    id: 2,
    name: "Corporate Website UX",
    title: "Corporate Website UX",
    type: "Business IP",
    status: "approved",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-18",
    filedDate: "2023-09-18",
    approvedDate: "2023-09-25",
    certificateNumber: "CA-2024-002",
    description: "AI-powered data analysis algorithm for financial markets",
    categories: ["Technology"],
    country: "Canada",
    applicant: "Jane Smith",
    verificationHash: "CERT-B8G0E3F9C6D4",
  },
  {
    id: 3,
    name: "Marketing Campaign Visuals",
    title: "Marketing Campaign Visuals",
    type: "Creative Asset IP",
    status: "under_review",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-20",
    filedDate: "2023-09-20",
    certificateNumber: "TM-2024-003",
    description: "Company brand name and slogan for retail fashion",
    categories: ["Fashion", "Lifestyle"],
    country: "United Kingdom",
    applicant: "Fashion Co Ltd",
  },
  {
    id: 4,
    name: "Mobile App Interface",
    title: "Mobile App Interface",
    type: "Business IP",
    status: "submitted",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-22",
    filedDate: "2023-09-22",
    certificateNumber: "CA-2024-004",
    description: "Unique user interface design for mobile application",
    categories: ["Technology", "Gaming"],
    country: "Germany",
    applicant: "UI Designer GmbH",
  },
  {
    id: 5,
    name: "Product Packaging Design",
    title: "Product Packaging Design",
    type: "Creative Asset IP",
    status: "approved",
    thumbnail: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-25",
    filedDate: "2023-09-25",
    certificateNumber: "CA-2024-005",
    description: "Cutting-edge fashion design studio with multiple award-winning collections",
    categories: ["Fashion"],
    country: "France",
    applicant: "Fashion Designer",
  },
  {
    id: 6,
    name: "Corporate Video Series",
    title: "Corporate Video Series",
    type: "Creative Asset IP",
    status: "minted",
    thumbnail: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=300&h=200",
    ipImage: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-28",
    filedDate: "2023-09-28",
    approvedDate: "2023-10-05",
    mintedDate: "2023-10-07",
    certificateNumber: "CA-2024-006",
    description: "Holistic wellness brand with global recognition and franchising opportunities",
    categories: ["Entertainment"],
    country: "Indonesia",
    applicant: "Wellness Corp",
    verificationHash: "CERT-C9H1F4G7D5E2",
  },
];

const countries = ["United States", "Canada", "United Kingdom", "Germany", "France", "Indonesia"];
const categories = ["Corporate", "Entertainment", "Fashion", "Gaming", "Lifestyle", "Technology"].sort();

const IPAssets = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const [showCertificateView, setShowCertificateView] = useState(false);
  const [activeTab, setActiveTab] = useState("certificates");
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useUser();
  
  // Mock wallet balance
  const [walletBalance, setWalletBalance] = useState(500);

  useEffect(() => {
    loadAIInsights();
  }, []);

  const loadAIInsights = async () => {
    setIsLoadingAI(true);
    try {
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
      }, 1000);
    } catch (error) {
      console.error('Failed to load AI insights:', error);
      setIsLoadingAI(false);
    }
  };

  const handleManageIP = (certificate: any) => {
    toast({
      title: "Managing IP",
      description: `Opening management interface for IP #${certificate.id}`,
    });
  };

  const handleDisableIP = (ipId: number) => {
    toast({
      title: "IP Disabled",
      description: `IP #${ipId} has been disabled`,
      variant: "destructive",
    });
  };
  
  const handleOpenClaimModal = () => {
    setIsClaimModalOpen(true);
  };
  
  const handleConfirmClaim = (ipType: string) => {
    setWalletBalance(prev => prev - 50);
    setIsClaimModalOpen(false);
    toast({
      title: "IP claim submitted",
      description: "Review process may take up to 3 working days.",
      variant: "default",
    });
  };

  const handleViewCertificate = (certificate: any) => {
    setSelectedCertificate(certificate);
    setShowCertificateView(true);
  };

  const handleMintCertificate = (certificate: any) => {
    toast({
      title: "Minting Certificate",
      description: `Starting minting process for ${certificate.name}`,
    });
  };

  const handleDownload = (certificate: any) => {
    toast({
      title: "Download Started",
      description: `Downloading certificate ${certificate.certificateNumber}`,
    });
  };

  const filteredCertificates = mockCertificates.filter((cert) => {
    const matchesSearch = cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cert.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter ? cert.type === typeFilter : true;
    const matchesStatus = statusFilter ? cert.status === statusFilter : true;
    const matchesCountry = countryFilter ? cert.country === countryFilter : true;
    const matchesCategory = categoryFilter ? cert.categories.includes(categoryFilter) : true;
    
    return matchesSearch && matchesType && matchesStatus && matchesCountry && matchesCategory;
  });

  const getStatusStats = () => {
    return {
      total: mockCertificates.length,
      submitted: mockCertificates.filter(c => c.status === 'submitted').length,
      under_review: mockCertificates.filter(c => c.status === 'under_review').length,
      approved: mockCertificates.filter(c => c.status === 'approved').length,
      minted: mockCertificates.filter(c => c.status === 'minted').length,
      rejected: mockCertificates.filter(c => c.status === 'rejected').length
    };
  };

  const stats = getStatusStats();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "minted":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "approved":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "under_review":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "submitted":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      case "rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "minted":
        return <Award className="h-3.5 w-3.5 mr-1" />;
      case "approved":
        return <CheckCircle className="h-3.5 w-3.5 mr-1" />;
      case "under_review":
      case "submitted":
        return <Clock className="h-3.5 w-3.5 mr-1" />;
      default:
        return null;
    }
  };

  const getStatusDisplayText = (status: string) => {
    switch (status) {
      case "under_review":
        return "Under Review";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">IP Assets</h1>
          <p className="text-gray-600 mt-1">
            Manage and track all your intellectual property registrations ({mockCertificates.length} total)
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="mr-4 text-sm">
            <span className="font-medium">Wallet Balance: </span>
            <span className="text-green-600 font-bold">{walletBalance} IGL</span>
          </div>
          <Button 
            onClick={handleOpenClaimModal}
            className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Claim IP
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
                <div className="text-2xl font-bold text-[#3bbdf4]">{stats.total}</div>
                <div className="text-sm text-[#888da9]">Total</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{stats.submitted}</div>
                <div className="text-sm text-[#888da9]">Submitted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">{stats.under_review}</div>
                <div className="text-sm text-[#888da9]">Under Review</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{stats.approved}</div>
                <div className="text-sm text-[#888da9]">Approved</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{stats.minted}</div>
                <div className="text-sm text-[#888da9]">Minted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
                <div className="text-sm text-[#888da9]">Rejected</div>
              </CardContent>
            </Card>
          </div>

          {/* Enhanced Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:w-1/3">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search IP by name..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32 md:w-40">
                  <SelectValue placeholder="IP Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Types</SelectItem>
                  <SelectItem value="Business IP">Business IP</SelectItem>
                  <SelectItem value="Creative Asset IP">Creative Asset IP</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 md:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Statuses</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="minted">Minted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>

              <Select value={countryFilter} onValueChange={setCountryFilter}>
                <SelectTrigger className="w-32 md:w-40">
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Countries</SelectItem>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-32 md:w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <div className="flex bg-gray-100 dark:bg-gray-800 rounded-md p-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`rounded-md ${viewMode === "grid" ? "bg-white dark:bg-gray-700 text-[#3bbdf4] shadow-sm" : ""}`}
                  onClick={() => setViewMode("grid")}
                >
                  <Grid2X2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`rounded-md ${viewMode === "list" ? "bg-white dark:bg-gray-700 text-[#3bbdf4] shadow-sm" : ""}`}
                  onClick={() => setViewMode("list")}
                >
                  <LayoutList className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Certificates Display */}
          {filteredCertificates.length > 0 ? (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {filteredCertificates.map((certificate) => (
                viewMode === "grid" ? (
                  <Card key={certificate.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-40 overflow-hidden relative">
                      <img 
                        src={certificate.thumbnail} 
                        alt={certificate.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <Badge
                        className={`absolute top-3 right-3 ${getStatusColor(certificate.status)} flex items-center gap-1`}
                      >
                        {getStatusIcon(certificate.status)}
                        {getStatusDisplayText(certificate.status)}
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <CardTitle className="text-lg">{certificate.name}</CardTitle>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewCertificate(certificate)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            {certificate.status === 'approved' && (
                              <DropdownMenuItem onClick={() => handleMintCertificate(certificate)}>
                                <Award className="h-4 w-4 mr-2" />
                                Mint Certificate
                              </DropdownMenuItem>
                            )}
                            {certificate.status === 'minted' && (
                              <DropdownMenuItem onClick={() => handleDownload(certificate)}>
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleManageIP(certificate)}>
                              <Settings className="h-4 w-4 mr-2" />
                              Manage
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDisableIP(certificate.id)}
                              className="text-red-600 dark:text-red-400"
                            >
                              Disable
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="space-y-2">
                        <p className="text-sm text-[#888da9] line-clamp-2">{certificate.description}</p>
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">
                            {certificate.type}
                          </Badge>
                          {certificate.categories.slice(0, 2).map((category) => (
                            <Badge key={category} variant="secondary" className="text-xs">
                              {category}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-[#888da9]">
                          <div className="flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            {certificate.country}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {certificate.created}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2">
                      <div className="w-full">
                        {certificate.status === 'approved' ? (
                          <Button 
                            size="sm" 
                            className="w-full bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                            onClick={() => handleMintCertificate(certificate)}
                          >
                            <Award className="h-4 w-4 mr-1" />
                            Mint Certificate
                          </Button>
                        ) : certificate.status === 'minted' ? (
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="flex-1"
                              onClick={() => handleViewCertificate(certificate)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button 
                              size="sm" 
                              className="flex-1 bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                              onClick={() => handleDownload(certificate)}
                            >
                              <Download className="h-4 w-4 mr-1" />
                              Download
                            </Button>
                          </div>
                        ) : (
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="w-full"
                            onClick={() => handleViewCertificate(certificate)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                ) : (
                  // ... keep existing code (list view implementation)
                  <Card key={certificate.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row">
                      <div className="w-full md:w-48 md:h-full relative">
                        <img 
                          src={certificate.thumbnail} 
                          alt={certificate.name}
                          className="w-full h-40 md:h-full object-cover"
                        />
                        <Badge
                          className={`absolute top-3 right-3 ${getStatusColor(certificate.status)} flex items-center gap-1`}
                        >
                          {getStatusIcon(certificate.status)}
                          {getStatusDisplayText(certificate.status)}
                        </Badge>
                      </div>
                      <div className="flex flex-col flex-grow">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between">
                            <CardTitle className="text-lg">{certificate.name}</CardTitle>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewCertificate(certificate)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {certificate.status === 'approved' && (
                                  <DropdownMenuItem onClick={() => handleMintCertificate(certificate)}>
                                    <Award className="h-4 w-4 mr-2" />
                                    Mint Certificate
                                  </DropdownMenuItem>
                                )}
                                {certificate.status === 'minted' && (
                                  <DropdownMenuItem onClick={() => handleDownload(certificate)}>
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => handleManageIP(certificate)}>
                                  <Settings className="h-4 w-4 mr-2" />
                                  Manage
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  onClick={() => handleDisableIP(certificate.id)}
                                  className="text-red-600 dark:text-red-400"
                                >
                                  Disable
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardHeader>
                        <CardContent className="pb-2">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <p className="text-sm text-[#888da9]">{certificate.description}</p>
                              <div className="flex flex-wrap gap-1">
                                <Badge variant="outline" className="text-xs">
                                  {certificate.type}
                                </Badge>
                                {certificate.categories.slice(0, 2).map((category) => (
                                  <Badge key={category} variant="secondary" className="text-xs">
                                    {category}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Globe className="h-4 w-4 text-[#888da9]" />
                                <span className="text-sm text-[#888da9]">Country:</span>
                                <span className="text-sm font-medium text-[#1d1f33]">{certificate.country}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-[#888da9]" />
                                <span className="text-sm text-[#888da9]">Created:</span>
                                <span className="text-sm font-medium text-[#1d1f33]">{certificate.created}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="pt-2 justify-end">
                          {certificate.status === 'approved' ? (
                            <Button 
                              size="sm" 
                              className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                              onClick={() => handleMintCertificate(certificate)}
                            >
                              <Award className="h-4 w-4 mr-1" />
                              Mint Certificate
                            </Button>
                          ) : certificate.status === 'minted' ? (
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleViewCertificate(certificate)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button 
                                size="sm" 
                                className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                                onClick={() => handleDownload(certificate)}
                              >
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                            </div>
                          ) : (
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleViewCertificate(certificate)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View Details
                            </Button>
                          )}
                        </CardFooter>
                      </div>
                    </div>
                  </Card>
                )
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-60 bg-gray-50 dark:bg-gray-800 rounded-md border border-dashed border-gray-300 dark:border-gray-600">
              <div className="text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-gray-200">No IP assets found</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {searchQuery || typeFilter || statusFilter ? 
                    "Try adjusting your search or filters" : 
                    "Get started by claiming a new IP asset"}
                </p>
                <div className="mt-6">
                  <Button
                    onClick={handleOpenClaimModal}
                    className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Claim IP
                  </Button>
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="ai-insights">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-5 w-5 mr-2" />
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
                  <Target className="h-5 w-5 mr-2" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {aiInsights?.recommendations.map((recommendation: string, index: number) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-700">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="monitoring">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Infringement Monitoring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    <div>
                      <h4 className="font-semibold text-orange-900">Potential Infringement Detected</h4>
                      <p className="text-sm text-orange-700">Similar logo design found on marketplace</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Investigate
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-blue-600" />
                    <div>
                      <h4 className="font-semibold text-blue-900">Renewal Reminder</h4>
                      <p className="text-sm text-blue-700">Brand trademark expires in 30 days</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">
                    Renew
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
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
                  <Target className="h-5 w-5 mr-2" />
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Certificate Details</DialogTitle>
          </DialogHeader>
          {selectedCertificate && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold">{selectedCertificate.name}</h3>
                  <p className="text-sm text-gray-600">{selectedCertificate.description}</p>
                </div>
                <div>
                  <img 
                    src={selectedCertificate.thumbnail} 
                    alt={selectedCertificate.name}
                    className="w-full h-32 object-cover rounded"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Certificate Number:</span>
                  <p>{selectedCertificate.certificateNumber}</p>
                </div>
                <div>
                  <span className="font-medium">Status:</span>
                  <p className="capitalize">{selectedCertificate.status}</p>
                </div>
                <div>
                  <span className="font-medium">Type:</span>
                  <p>{selectedCertificate.type}</p>
                </div>
                <div>
                  <span className="font-medium">Country:</span>
                  <p>{selectedCertificate.country}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <IPClaimModal 
        isOpen={isClaimModalOpen} 
        onClose={() => setIsClaimModalOpen(false)} 
        onConfirm={handleConfirmClaim}
        currentBalance={walletBalance}
      />
    </div>
  );
};

export default IPAssets;
