import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import {
  Users,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Store,
  Coins,
  Building,
  Gavel,
  Mail,
  User,
  Calendar,
  FileText,
  AlertTriangle
} from 'lucide-react';

interface Application {
  id: string;
  type: 'service_provider' | 'brm_minting' | 'store_license' | 'tender_launch' | 'licensor' | 'licensee' | 'factory';
  title: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  submittedAt: string;
  applicant: {
    name: string;
    email: string;
    organization?: string;
  };
  details: any;
  reviewNotes?: string;
}

export const AdminApplications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([
    {
      id: '1',
      type: 'service_provider',
      title: 'IP Consultation Services',
      description: 'Professional IP advisory and consultation services for startups and enterprises',
      status: 'pending',
      submittedAt: '2024-01-15T10:30:00Z',
      applicant: {
        name: 'Dr. Michael Rodriguez',
        email: 'michael@ipconsulting.com',
        organization: 'IP Consulting Group'
      },
      details: {
        serviceTypes: ['IP Strategy', 'Patent Filing', 'Trademark Registration'],
        experience: '15 years',
        credentials: ['Patent Attorney', 'IP Law Specialist'],
        clientReferences: 3
      }
    },
    {
      id: '2',
      type: 'brm_minting',
      title: 'Blockchain Rights Management Token',
      description: 'Request to mint BRM tokens for digital rights management platform',
      status: 'under_review',
      submittedAt: '2024-01-14T14:20:00Z',
      applicant: {
        name: 'Sarah Kim',
        email: 'sarah@digitalrights.com',
        organization: 'Digital Rights Solutions'
      },
      details: {
        tokenAmount: 100000,
        purpose: 'Digital content licensing platform',
        businessModel: 'Subscription + Transaction fees',
        projectedUsers: 50000
      }
    },
    {
      id: '3',
      type: 'store_license',
      title: 'Licensed Product Marketplace',
      description: 'Online store for selling licensed merchandise and products',
      status: 'approved',
      submittedAt: '2024-01-10T09:15:00Z',
      applicant: {
        name: 'Jennifer Chen',
        email: 'jennifer@brandedstore.com',
        organization: 'Branded Store Inc'
      },
      details: {
        storeType: 'E-commerce Marketplace',
        productCategories: ['Apparel', 'Electronics', 'Home Goods'],
        licensingPartners: ['Disney', 'Nike', 'Apple'],
        expectedRevenue: 2000000
      },
      reviewNotes: 'All licensing agreements verified. Store approved for operation.'
    },
    {
      id: '4',
      type: 'tender_launch',
      title: 'Smart City IoT Platform Development',
      description: 'Public tender for developing IoT infrastructure for smart city initiative',
      status: 'pending',
      submittedAt: '2024-01-12T16:45:00Z',
      applicant: {
        name: 'Robert Thompson',
        email: 'robert@smartcitytech.com',
        organization: 'Smart City Technologies'
      },
      details: {
        projectBudget: 5000000,
        duration: '24 months',
        teamSize: 50,
        technologies: ['IoT', 'AI', 'Blockchain', '5G'],
        previousProjects: 12
      }
    },
    {
      id: '5',
      type: 'licensor',
      title: 'IP Portfolio Registration',
      description: 'Application to register as a licensor with multiple IP assets',
      status: 'pending',
      submittedAt: '2024-01-16T11:00:00Z',
      applicant: {
        name: 'David Martinez',
        email: 'david@creativestudio.com',
        organization: 'Creative Studio LLC'
      },
      details: {
        ipCount: 25,
        categories: ['Entertainment', 'Gaming', 'Merchandise'],
        annualRevenue: 1500000,
        yearsInBusiness: 8
      }
    },
    {
      id: '6',
      type: 'licensee',
      title: 'Licensed Products Distribution',
      description: 'Application to become a licensee for branded product distribution',
      status: 'under_review',
      submittedAt: '2024-01-17T09:30:00Z',
      applicant: {
        name: 'Emily Watson',
        email: 'emily@distroplus.com',
        organization: 'DistroPLus Corp'
      },
      details: {
        targetCategories: ['Apparel', 'Accessories', 'Home Goods'],
        distributionNetwork: 'North America, Europe',
        annualCapacity: 500000,
        existingPartnerships: 12
      }
    },
    {
      id: '7',
      type: 'factory',
      title: 'Licensed Manufacturing Facility',
      description: 'Application to register manufacturing facility for licensed products',
      status: 'pending',
      submittedAt: '2024-01-18T14:15:00Z',
      applicant: {
        name: 'James Lee',
        email: 'james@precisionmfg.com',
        organization: 'Precision Manufacturing Co.'
      },
      details: {
        location: 'Vietnam',
        certifications: ['ISO 9001', 'BSCI', 'WRAP'],
        productionCapacity: '1M units/month',
        specializations: ['Textiles', 'Electronics', 'Plastics']
      }
    }
  ]);

  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');

  const getApplicationsByType = (type: string) => {
    if (type === 'all') return applications;
    return applications.filter(app => app.type === type);
  };

  const filteredApplications = getApplicationsByType(activeTab).filter(app => {
    const matchesSearch = app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.applicant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      case 'under_review':
        return <Badge className="bg-blue-100 text-blue-800"><Eye className="w-3 h-3 mr-1" />Under Review</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'service_provider':
        return <Users className="w-4 h-4" />;
      case 'brm_minting':
        return <Coins className="w-4 h-4" />;
      case 'store_license':
        return <Store className="w-4 h-4" />;
      case 'tender_launch':
        return <Gavel className="w-4 h-4" />;
      case 'licensor':
        return <Building className="w-4 h-4" />;
      case 'licensee':
        return <FileText className="w-4 h-4" />;
      case 'factory':
        return <Building className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'service_provider':
        return 'Service Provider';
      case 'brm_minting':
        return 'BRM Minting';
      case 'store_license':
        return 'Store License';
      case 'tender_launch':
        return 'Tender Launch';
      case 'licensor':
        return 'Licensor';
      case 'licensee':
        return 'Licensee';
      case 'factory':
        return 'Factory';
      default:
        return 'Unknown';
    }
  };

  const handleStatusChange = async (appId: string, newStatus: string, notes?: string) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === appId 
          ? { ...app, status: newStatus as any, reviewNotes: notes || app.reviewNotes }
          : app
      )
    );

    // Send email notification
    const app = applications.find(a => a.id === appId);
    if (app) {
      await sendStatusEmail(app.applicant.email, app.title, newStatus, notes);
    }

    toast({
      title: "Status Updated",
      description: `Application ${newStatus}. Notification sent to applicant.`,
    });

    setIsViewModalOpen(false);
    setReviewNotes('');
  };

  const sendStatusEmail = async (email: string, title: string, status: string, notes?: string) => {
    console.log(`Sending email to ${email} about ${title} status change to ${status}`);
    if (notes) {
      console.log(`Review notes: ${notes}`);
    }
  };

  const handleViewApplication = (app: Application) => {
    setSelectedApp(app);
    setReviewNotes(app.reviewNotes || '');
    setIsViewModalOpen(true);
  };

  const renderApplicationDetails = (app: Application) => {
    switch (app.type) {
      case 'service_provider':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Service Types</Label>
                <div className="mt-1">
                  {app.details.serviceTypes?.map((service: string, index: number) => (
                    <Badge key={index} variant="outline" className="mr-1 mb-1">{service}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label>Experience</Label>
                <p className="mt-1">{app.details.experience}</p>
              </div>
            </div>
            <div>
              <Label>Credentials</Label>
              <div className="mt-1">
                {app.details.credentials?.map((cred: string, index: number) => (
                  <Badge key={index} variant="secondary" className="mr-1 mb-1">{cred}</Badge>
                ))}
              </div>
            </div>
          </div>
        );
      case 'brm_minting':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Token Amount</Label>
                <p className="mt-1">{app.details.tokenAmount?.toLocaleString()} BRM</p>
              </div>
              <div>
                <Label>Projected Users</Label>
                <p className="mt-1">{app.details.projectedUsers?.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <Label>Business Model</Label>
              <p className="mt-1">{app.details.businessModel}</p>
            </div>
          </div>
        );
      case 'store_license':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Store Type</Label>
                <p className="mt-1">{app.details.storeType}</p>
              </div>
              <div>
                <Label>Expected Revenue</Label>
                <p className="mt-1">${app.details.expectedRevenue?.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <Label>Product Categories</Label>
              <div className="mt-1">
                {app.details.productCategories?.map((category: string, index: number) => (
                  <Badge key={index} variant="outline" className="mr-1 mb-1">{category}</Badge>
                ))}
              </div>
            </div>
          </div>
        );
        case 'tender_launch':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Project Budget</Label>
                <p className="mt-1">${app.details.projectBudget?.toLocaleString()}</p>
              </div>
              <div>
                <Label>Duration</Label>
                <p className="mt-1">{app.details.duration}</p>
              </div>
            </div>
            <div>
              <Label>Technologies</Label>
              <div className="mt-1">
                {app.details.technologies?.map((tech: string, index: number) => (
                  <Badge key={index} variant="outline" className="mr-1 mb-1">{tech}</Badge>
                ))}
              </div>
            </div>
          </div>
        );
      case 'licensor':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>IP Count</Label>
                <p className="mt-1">{app.details.ipCount} assets</p>
              </div>
              <div>
                <Label>Annual Revenue</Label>
                <p className="mt-1">${app.details.annualRevenue?.toLocaleString()}</p>
              </div>
            </div>
            <div>
              <Label>Categories</Label>
              <div className="mt-1">
                {app.details.categories?.map((cat: string, index: number) => (
                  <Badge key={index} variant="outline" className="mr-1 mb-1">{cat}</Badge>
                ))}
              </div>
            </div>
          </div>
        );
      case 'licensee':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Annual Capacity</Label>
                <p className="mt-1">{app.details.annualCapacity?.toLocaleString()} units</p>
              </div>
              <div>
                <Label>Existing Partnerships</Label>
                <p className="mt-1">{app.details.existingPartnerships}</p>
              </div>
            </div>
            <div>
              <Label>Target Categories</Label>
              <div className="mt-1">
                {app.details.targetCategories?.map((cat: string, index: number) => (
                  <Badge key={index} variant="outline" className="mr-1 mb-1">{cat}</Badge>
                ))}
              </div>
            </div>
            <div>
              <Label>Distribution Network</Label>
              <p className="mt-1">{app.details.distributionNetwork}</p>
            </div>
          </div>
        );
      case 'factory':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Location</Label>
                <p className="mt-1">{app.details.location}</p>
              </div>
              <div>
                <Label>Production Capacity</Label>
                <p className="mt-1">{app.details.productionCapacity}</p>
              </div>
            </div>
            <div>
              <Label>Certifications</Label>
              <div className="mt-1">
                {app.details.certifications?.map((cert: string, index: number) => (
                  <Badge key={index} variant="secondary" className="mr-1 mb-1">{cert}</Badge>
                ))}
              </div>
            </div>
            <div>
              <Label>Specializations</Label>
              <div className="mt-1">
                {app.details.specializations?.map((spec: string, index: number) => (
                  <Badge key={index} variant="outline" className="mr-1 mb-1">{spec}</Badge>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return <p>No additional details available</p>;
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Application Management</h1>
          <p className="text-gray-600 mt-2">Review and approve platform applications</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Building className="w-4 h-4 mr-2" />
          {applications.length} Applications
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Licensors</p>
                <p className="text-xl font-bold text-blue-600">
                  {applications.filter(a => a.type === 'licensor').length}
                </p>
              </div>
              <Building className="w-6 h-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Licensees</p>
                <p className="text-xl font-bold text-green-600">
                  {applications.filter(a => a.type === 'licensee').length}
                </p>
              </div>
              <FileText className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Factories</p>
                <p className="text-xl font-bold text-orange-600">
                  {applications.filter(a => a.type === 'factory').length}
                </p>
              </div>
              <Building className="w-6 h-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Service Providers</p>
                <p className="text-xl font-bold text-purple-600">
                  {applications.filter(a => a.type === 'service_provider').length}
                </p>
              </div>
              <Users className="w-6 h-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">BRM Requests</p>
                <p className="text-xl font-bold text-indigo-600">
                  {applications.filter(a => a.type === 'brm_minting').length}
                </p>
              </div>
              <Coins className="w-6 h-6 text-indigo-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Store Licenses</p>
                <p className="text-xl font-bold text-teal-600">
                  {applications.filter(a => a.type === 'store_license').length}
                </p>
              </div>
              <Store className="w-6 h-6 text-teal-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-600">Tenders</p>
                <p className="text-xl font-bold text-rose-600">
                  {applications.filter(a => a.type === 'tender_launch').length}
                </p>
              </div>
              <Gavel className="w-6 h-6 text-rose-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Applications</CardTitle>
          <CardDescription>Review and manage all platform applications</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="flex-wrap">
              <TabsTrigger value="all">All Applications</TabsTrigger>
              <TabsTrigger value="licensor">Licensors</TabsTrigger>
              <TabsTrigger value="licensee">Licensees</TabsTrigger>
              <TabsTrigger value="factory">Factories</TabsTrigger>
              <TabsTrigger value="service_provider">Service Providers</TabsTrigger>
              <TabsTrigger value="brm_minting">BRM Minting</TabsTrigger>
              <TabsTrigger value="store_license">Store Licenses</TabsTrigger>
              <TabsTrigger value="tender_launch">Tenders</TabsTrigger>
            </TabsList>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <TabsContent value={activeTab}>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApplications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          {getTypeIcon(app.type)}
                          <div>
                            <div className="font-medium">{app.title}</div>
                            <div className="text-sm text-gray-600 truncate max-w-xs">
                              {app.description}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {getTypeLabel(app.type)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{app.applicant.name}</div>
                          <div className="text-sm text-gray-600">{app.applicant.organization}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(app.status)}</TableCell>
                      <TableCell>
                        {new Date(app.submittedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewApplication(app)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Application Review Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Application Review</DialogTitle>
            <DialogDescription>Review and approve or reject the application</DialogDescription>
          </DialogHeader>
          {selectedApp && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{selectedApp.title}</h3>
                  <p className="text-gray-600 mt-1">{selectedApp.description}</p>
                  <div className="flex items-center space-x-4 mt-3">
                    <Badge variant="outline">
                      {getTypeIcon(selectedApp.type)}
                      <span className="ml-1">{getTypeLabel(selectedApp.type)}</span>
                    </Badge>
                    {getStatusBadge(selectedApp.status)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Applicant Information</Label>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">{selectedApp.applicant.name}</div>
                        <div className="text-sm text-gray-600">{selectedApp.applicant.email}</div>
                        {selectedApp.applicant.organization && (
                          <div className="text-sm text-gray-600">{selectedApp.applicant.organization}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-600">Submission Details</Label>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">
                        Submitted: {new Date(selectedApp.submittedAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600">Application Details</Label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                  {renderApplicationDetails(selectedApp)}
                </div>
              </div>

              <div>
                <Label htmlFor="reviewNotes" className="text-sm font-medium text-gray-600">
                  Review Notes
                </Label>
                <Textarea
                  id="reviewNotes"
                  placeholder="Add your review notes here..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  className="mt-2"
                  rows={4}
                />
              </div>

              {selectedApp.status === 'pending' || selectedApp.status === 'under_review' ? (
                <div className="flex justify-end space-x-4 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    variant="destructive" 
                    onClick={() => handleStatusChange(selectedApp.id, 'rejected', reviewNotes)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button 
                    onClick={() => handleStatusChange(selectedApp.id, 'approved', reviewNotes)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              ) : (
                selectedApp.reviewNotes && (
                  <div className="pt-4 border-t">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-600">Previous Review Notes</Label>
                      <p className="mt-1 text-sm">{selectedApp.reviewNotes}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminApplications;