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
import { toast } from '@/hooks/use-toast';
import {
  Shield,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Mail,
  FileText,
  User,
  Calendar,
  AlertTriangle,
  Zap
} from 'lucide-react';

interface CertificateRequest {
  id: string;
  title: string;
  description: string;
  type: 'trademark' | 'copyright' | 'patent' | 'design';
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  submittedAt: string;
  applicant: {
    name: string;
    email: string;
    organization?: string;
  };
  documents: string[];
  reviewNotes?: string;
  estimatedValue: number;
}

export const AdminCertificates: React.FC = () => {
  const [certificates, setCertificates] = useState<CertificateRequest[]>([
    {
      id: '1',
      title: 'Revolutionary AI Algorithm Patent',
      description: 'Machine learning algorithm for predictive analytics in healthcare',
      type: 'patent',
      status: 'pending',
      priority: 'high',
      submittedAt: '2024-01-15T10:30:00Z',
      applicant: {
        name: 'Dr. Sarah Chen',
        email: 'sarah.chen@techcorp.com',
        organization: 'TechCorp Solutions'
      },
      documents: ['algorithm_description.pdf', 'technical_specifications.pdf', 'prior_art_search.pdf'],
      estimatedValue: 250000
    },
    {
      id: '2',
      title: 'Creative Studio Logo Trademark',
      description: 'Brand logo and associated visual identity elements',
      type: 'trademark',
      status: 'under_review',
      priority: 'medium',
      submittedAt: '2024-01-14T14:20:00Z',
      applicant: {
        name: 'John Smith',
        email: 'john@creativestudios.com',
        organization: 'Creative Studios Ltd'
      },
      documents: ['logo_design.pdf', 'brand_guidelines.pdf'],
      estimatedValue: 50000
    },
    {
      id: '3',
      title: 'Software Application Copyright',
      description: 'Mobile application for financial planning and budgeting',
      type: 'copyright',
      status: 'approved',
      priority: 'low',
      submittedAt: '2024-01-10T09:15:00Z',
      applicant: {
        name: 'Mike Johnson',
        email: 'mike@financeapp.com'
      },
      documents: ['source_code.zip', 'ui_screenshots.pdf'],
      reviewNotes: 'All documentation complete. Approved for standard copyright protection.',
      estimatedValue: 75000
    },
    {
      id: '4',
      title: 'Industrial Design Patent',
      description: 'Unique ergonomic design for office chair with adjustable features',
      type: 'design',
      status: 'rejected',
      priority: 'medium',
      submittedAt: '2024-01-08T16:45:00Z',
      applicant: {
        name: 'Lisa Wong',
        email: 'lisa@furniturecorp.com',
        organization: 'Modern Furniture Corp'
      },
      documents: ['design_drawings.pdf', '3d_models.zip'],
      reviewNotes: 'Design lacks novelty. Similar designs exist in the market. Please revise and resubmit.',
      estimatedValue: 120000
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState<CertificateRequest | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.applicant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || cert.status === statusFilter;
    const matchesType = typeFilter === 'all' || cert.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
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

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge variant="destructive"><Zap className="w-3 h-3 mr-1" />Urgent</Badge>;
      case 'high':
        return <Badge className="bg-orange-100 text-orange-800"><AlertTriangle className="w-3 h-3 mr-1" />High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low':
        return <Badge variant="secondary">Low</Badge>;
      default:
        return <Badge variant="secondary">Normal</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'patent':
        return <Shield className="w-4 h-4" />;
      case 'trademark':
        return <Zap className="w-4 h-4" />;
      case 'copyright':
        return <FileText className="w-4 h-4" />;
      case 'design':
        return <Eye className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const handleStatusChange = async (certId: string, newStatus: string, notes?: string) => {
    setCertificates(prev =>
      prev.map(cert =>
        cert.id === certId 
          ? { ...cert, status: newStatus as any, reviewNotes: notes || cert.reviewNotes }
          : cert
      )
    );

    // Send email notification to applicant
    const cert = certificates.find(c => c.id === certId);
    if (cert) {
      await sendStatusEmail(cert.applicant.email, cert.title, newStatus, notes);
    }

    toast({
      title: "Status Updated",
      description: `Certificate request ${newStatus}. Notification sent to applicant.`,
    });

    setIsViewModalOpen(false);
    setReviewNotes('');
  };

  const sendStatusEmail = async (email: string, title: string, status: string, notes?: string) => {
    // This would integrate with your email service
    console.log(`Sending email to ${email} about ${title} status change to ${status}`);
    if (notes) {
      console.log(`Review notes: ${notes}`);
    }
  };

  const handleViewCertificate = (cert: CertificateRequest) => {
    setSelectedCert(cert);
    setReviewNotes(cert.reviewNotes || '');
    setIsViewModalOpen(true);
  };

  const handleApprove = () => {
    if (selectedCert) {
      handleStatusChange(selectedCert.id, 'approved', reviewNotes);
    }
  };

  const handleReject = () => {
    if (selectedCert && reviewNotes.trim()) {
      handleStatusChange(selectedCert.id, 'rejected', reviewNotes);
    } else {
      toast({
        title: "Review Notes Required",
        description: "Please provide review notes before rejecting a certificate request.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Certificate Management</h1>
          <p className="text-gray-600 mt-2">Review and approve IP certificate requests</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Shield className="w-4 h-4 mr-2" />
          {certificates.length} Applications
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {certificates.filter(c => c.status === 'pending').length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Under Review</p>
                <p className="text-2xl font-bold text-blue-600">
                  {certificates.filter(c => c.status === 'under_review').length}
                </p>
              </div>
              <Eye className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600">
                  {certificates.filter(c => c.status === 'approved').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${certificates.reduce((sum, c) => sum + c.estimatedValue, 0).toLocaleString()}
                </p>
              </div>
              <Shield className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Certificate Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Certificate Requests</CardTitle>
          <CardDescription>Review and manage IP certificate applications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search certificates..."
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
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="patent">Patents</SelectItem>
                <SelectItem value="trademark">Trademarks</SelectItem>
                <SelectItem value="copyright">Copyrights</SelectItem>
                <SelectItem value="design">Designs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Applicant</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCertificates.map((cert) => (
                <TableRow key={cert.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {getTypeIcon(cert.type)}
                      <div>
                        <div className="font-medium">{cert.title}</div>
                        <div className="text-sm text-gray-600 truncate max-w-xs">
                          {cert.description}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {cert.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{cert.applicant.name}</div>
                      <div className="text-sm text-gray-600">{cert.applicant.organization}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(cert.priority)}</TableCell>
                  <TableCell>{getStatusBadge(cert.status)}</TableCell>
                  <TableCell>
                    {new Date(cert.submittedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>${cert.estimatedValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewCertificate(cert)}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Certificate Review Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Certificate Review</DialogTitle>
            <DialogDescription>Review and approve or reject certificate request</DialogDescription>
          </DialogHeader>
          {selectedCert && (
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{selectedCert.title}</h3>
                  <p className="text-gray-600 mt-1">{selectedCert.description}</p>
                  <div className="flex items-center space-x-4 mt-3">
                    <Badge variant="outline" className="capitalize">
                      {getTypeIcon(selectedCert.type)}
                      <span className="ml-1">{selectedCert.type}</span>
                    </Badge>
                    {getPriorityBadge(selectedCert.priority)}
                    {getStatusBadge(selectedCert.status)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">
                    ${selectedCert.estimatedValue.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Estimated Value</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Applicant Information</Label>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">{selectedCert.applicant.name}</div>
                        <div className="text-sm text-gray-600">{selectedCert.applicant.email}</div>
                        {selectedCert.applicant.organization && (
                          <div className="text-sm text-gray-600">{selectedCert.applicant.organization}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-600">Submission Details</Label>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3 mb-2">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">
                        Submitted: {new Date(selectedCert.submittedAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">{selectedCert.documents.length} documents attached</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600">Supporting Documents</Label>
                <div className="mt-2 space-y-2">
                  {selectedCert.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium">{doc}</span>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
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

              {selectedCert.status === 'pending' || selectedCert.status === 'under_review' ? (
                <div className="flex justify-end space-x-4 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" onClick={handleReject}>
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button onClick={handleApprove} className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t">
                  {selectedCert.reviewNotes && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <Label className="text-sm font-medium text-gray-600">Previous Review Notes</Label>
                      <p className="mt-1 text-sm">{selectedCert.reviewNotes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminCertificates;