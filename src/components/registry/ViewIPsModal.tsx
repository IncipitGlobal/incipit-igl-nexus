import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  Search,
  Filter,
  Grid3x3,
  List,
  Star,
  Eye,
  DollarSign,
  TrendingUp,
  Globe,
  Calendar,
  ArrowUpDown
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface ViewIPsModalProps {
  isOpen: boolean;
  onClose: () => void;
  category?: string;
}

const ViewIPsModal: React.FC<ViewIPsModalProps> = ({ isOpen, onClose, category }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [searchTerm, setSearchTerm] = useState('');

  const mockIPs = [
    {
      id: '1',
      title: 'AI-Powered Authentication System',
      description: 'Advanced biometric authentication with machine learning',
      category: 'Software',
      owner: 'TechFlow Inc.',
      marketValue: '$450K',
      brmScore: 9.2,
      verificationScore: 95,
      country: 'United States',
      registrationDate: '2024-01-12',
      views: 3847,
      trend: '+34%'
    },
    {
      id: '2',
      title: 'Quantum Encryption Protocol',
      description: 'Next-generation encryption using quantum computing principles',
      category: 'Software',
      owner: 'QuantumSec Ltd.',
      marketValue: '$890K',
      brmScore: 9.5,
      verificationScore: 98,
      country: 'Canada',
      registrationDate: '2023-11-08',
      views: 5234,
      trend: '+67%'
    },
    {
      id: '3',
      title: 'Blockchain Identity Platform',
      description: 'Decentralized identity verification system',
      category: 'Software',
      owner: 'BlockID Corp.',
      marketValue: '$620K',
      brmScore: 8.8,
      verificationScore: 92,
      country: 'Singapore',
      registrationDate: '2024-02-15',
      views: 4156,
      trend: '+45%'
    },
    {
      id: '4',
      title: 'IoT Security Framework',
      description: 'Comprehensive security solution for IoT devices',
      category: 'Software',
      owner: 'SecureIoT Inc.',
      marketValue: '$340K',
      brmScore: 8.5,
      verificationScore: 89,
      country: 'Germany',
      registrationDate: '2024-03-20',
      views: 2891,
      trend: '+28%'
    },
    {
      id: '5',
      title: 'Biometric Payment System',
      description: 'Fingerprint and facial recognition for secure payments',
      category: 'FinTech',
      owner: 'PaySecure Ltd.',
      marketValue: '$520K',
      brmScore: 9.0,
      verificationScore: 94,
      country: 'United Kingdom',
      registrationDate: '2023-12-10',
      views: 4523,
      trend: '+52%'
    },
    {
      id: '6',
      title: 'Zero-Knowledge Authentication',
      description: 'Privacy-preserving authentication protocol',
      category: 'Software',
      owner: 'PrivacyTech Inc.',
      marketValue: '$710K',
      brmScore: 9.3,
      verificationScore: 96,
      country: 'Switzerland',
      registrationDate: '2024-01-25',
      views: 3672,
      trend: '+41%'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Browse IPs {category && `- ${category}`}</span>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Filters and Search */}
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search IPs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <ArrowUpDown className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Most Relevant</SelectItem>
                <SelectItem value="value-high">Value: High to Low</SelectItem>
                <SelectItem value="value-low">Value: Low to High</SelectItem>
                <SelectItem value="score">BRM Score</SelectItem>
                <SelectItem value="views">Most Viewed</SelectItem>
                <SelectItem value="date">Recently Added</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Badge variant="outline">All Categories</Badge>
            <Badge variant="outline">Verified Only</Badge>
            <Badge variant="outline">High Value</Badge>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {mockIPs.length} results</span>
          <span>Updated 5 minutes ago</span>
        </div>

        {/* IP Grid/List */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-2 gap-4' : 'space-y-3'}>
          {mockIPs.map((ip) => (
            <Card key={ip.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-bold mb-1">{ip.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">{ip.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <Badge variant="outline">{ip.category}</Badge>
                    <div className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      {ip.country}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {ip.registrationDate}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-center p-2 bg-secondary/50 rounded">
                      <div className="font-bold text-sm">{ip.marketValue}</div>
                      <div className="text-xs text-muted-foreground">Value</div>
                    </div>
                    <div className="text-center p-2 bg-secondary/50 rounded">
                      <div className="font-bold text-sm flex items-center justify-center gap-1">
                        <Star className="h-3 w-3 text-yellow-600" />
                        {ip.brmScore}
                      </div>
                      <div className="text-xs text-muted-foreground">BRM</div>
                    </div>
                    <div className="text-center p-2 bg-secondary/50 rounded">
                      <div className="font-bold text-sm flex items-center justify-center gap-1">
                        <TrendingUp className="h-3 w-3 text-green-600" />
                        {ip.trend}
                      </div>
                      <div className="text-xs text-muted-foreground">Growth</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Eye className="h-3 w-3" />
                      {ip.views.toLocaleString()} views
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                      <Button size="sm">
                        Compare
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <Button variant="outline" size="sm">Previous</Button>
          <Button variant="outline" size="sm">1</Button>
          <Button variant="default" size="sm">2</Button>
          <Button variant="outline" size="sm">3</Button>
          <Button variant="outline" size="sm">Next</Button>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ViewIPsModal;