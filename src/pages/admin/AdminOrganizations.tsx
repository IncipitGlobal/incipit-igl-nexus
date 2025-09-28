import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import {
  Building2,
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Globe,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

interface Organization {
  id: string;
  name: string;
  description: string;
  industry: string;
  website_url: string;
  logo_url: string;
  team_size: string;
  status: 'active' | 'suspended' | 'pending';
  created_at: string;
  members_count: number;
  certificates_count: number;
  created_by: {
    name: string;
    email: string;
  };
}

export const AdminOrganizations: React.FC = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([
    {
      id: '1',
      name: 'TechCorp Solutions',
      description: 'Leading software development company specializing in enterprise solutions',
      industry: 'Technology',
      website_url: 'https://techcorp.com',
      logo_url: '',
      team_size: '50-100',
      status: 'active',
      created_at: '2024-01-15',
      members_count: 25,
      certificates_count: 12,
      created_by: {
        name: 'John Smith',
        email: 'john@techcorp.com'
      }
    },
    {
      id: '2',
      name: 'Creative Studios Ltd',
      description: 'Digital marketing and creative design agency',
      industry: 'Marketing',
      website_url: 'https://creativestudios.com',
      logo_url: '',
      team_size: '10-50',
      status: 'active',
      created_at: '2024-01-10',
      members_count: 15,
      certificates_count: 8,
      created_by: {
        name: 'Sarah Johnson',
        email: 'sarah@creativestudios.com'
      }
    },
    {
      id: '3',
      name: 'Innovation Labs',
      description: 'Research and development company focusing on AI and blockchain',
      industry: 'Research',
      website_url: 'https://innovationlabs.com',
      logo_url: '',
      team_size: '100+',
      status: 'pending',
      created_at: '2024-01-12',
      members_count: 3,
      certificates_count: 0,
      created_by: {
        name: 'Dr. Michael Chen',
        email: 'michael@innovationlabs.com'
      }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [industryFilter, setIndustryFilter] = useState('all');
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const filteredOrganizations = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.industry.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || org.status === statusFilter;
    const matchesIndustry = industryFilter === 'all' || org.industry === industryFilter;
    
    return matchesSearch && matchesStatus && matchesIndustry;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Active</Badge>;
      case 'suspended':
        return <Badge className="bg-red-100 text-red-800"><XCircle className="w-3 h-3 mr-1" />Suspended</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleStatusChange = async (orgId: string, newStatus: string) => {
    setOrganizations(prev => 
      prev.map(org => 
        org.id === orgId ? { ...org, status: newStatus as any } : org
      )
    );
    
    toast({
      title: "Status Updated",
      description: `Organization status changed to ${newStatus}`,
    });
  };

  const handleDeleteOrganization = async (orgId: string) => {
    setOrganizations(prev => prev.filter(org => org.id !== orgId));
    toast({
      title: "Organization Deleted",
      description: "Organization has been permanently deleted",
      variant: "destructive",
    });
  };

  const handleViewOrganization = (org: Organization) => {
    setSelectedOrg(org);
    setIsViewModalOpen(true);
  };

  const handleEditOrganization = (org: Organization) => {
    setSelectedOrg(org);
    setIsEditModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Organizations</h1>
          <p className="text-gray-600 mt-2">Manage registered organizations and their permissions</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          <Building2 className="w-4 h-4 mr-2" />
          {organizations.length} Organizations
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Organizations</p>
                <p className="text-2xl font-bold text-gray-900">{organizations.length}</p>
              </div>
              <Building2 className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-bold text-green-600">
                  {organizations.filter(o => o.status === 'active').length}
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
                <p className="text-sm font-medium text-gray-600">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {organizations.filter(o => o.status === 'pending').length}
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
                <p className="text-sm font-medium text-gray-600">Total Members</p>
                <p className="text-2xl font-bold text-purple-600">
                  {organizations.reduce((sum, o) => sum + o.members_count, 0)}
                </p>
              </div>
              <Users className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Organization Management</CardTitle>
          <CardDescription>Search, filter, and manage all registered organizations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search organizations..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Industries</SelectItem>
                <SelectItem value="Technology">Technology</SelectItem>
                <SelectItem value="Marketing">Marketing</SelectItem>
                <SelectItem value="Research">Research</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Members</TableHead>
                <TableHead>Certificates</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrganizations.map((org) => (
                <TableRow key={org.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-medium">
                        {org.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium">{org.name}</div>
                        <div className="text-sm text-gray-600">{org.created_by.name}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{org.industry}</TableCell>
                  <TableCell>{org.members_count}</TableCell>
                  <TableCell>{org.certificates_count}</TableCell>
                  <TableCell>{getStatusBadge(org.status)}</TableCell>
                  <TableCell>
                    {new Date(org.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewOrganization(org)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditOrganization(org)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Select onValueChange={(value) => handleStatusChange(org.id, value)}>
                        <SelectTrigger className="w-[100px] h-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Approve</SelectItem>
                          <SelectItem value="suspended">Suspend</SelectItem>
                          <SelectItem value="pending">Set Pending</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Organization Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Organization Details</DialogTitle>
            <DialogDescription>Complete information about the organization</DialogDescription>
          </DialogHeader>
          {selectedOrg && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                  {selectedOrg.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold">{selectedOrg.name}</h3>
                  <p className="text-gray-600">{selectedOrg.industry}</p>
                  {getStatusBadge(selectedOrg.status)}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Description</Label>
                  <p className="mt-1">{selectedOrg.description}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Team Size</Label>
                  <p className="mt-1">{selectedOrg.team_size} employees</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Website</Label>
                  <p className="mt-1">
                    <a href={selectedOrg.website_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      {selectedOrg.website_url}
                    </a>
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Created By</Label>
                  <p className="mt-1">{selectedOrg.created_by.name}</p>
                  <p className="text-sm text-gray-600">{selectedOrg.created_by.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedOrg.members_count}</div>
                  <div className="text-sm text-gray-600">Members</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{selectedOrg.certificates_count}</div>
                  <div className="text-sm text-gray-600">Certificates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.floor((Date.now() - new Date(selectedOrg.created_at).getTime()) / (1000 * 60 * 60 * 24))}
                  </div>
                  <div className="text-sm text-gray-600">Days Active</div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrganizations;