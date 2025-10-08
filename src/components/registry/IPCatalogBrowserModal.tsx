import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Search, 
  Filter,
  Check,
  Plus,
  X
} from 'lucide-react';

interface IPCatalogBrowserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectIP: (ip: any) => void;
  selectedIPs?: any[];
  maxSelection?: number;
}

const IPCatalogBrowserModal: React.FC<IPCatalogBrowserModalProps> = ({
  isOpen,
  onClose,
  onSelectIP,
  selectedIPs = [],
  maxSelection = 3
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const mockCatalogIPs = [
    {
      id: 'ip-cat-001',
      title: 'CloudSync Brand Identity',
      owner: 'CloudSync Technologies',
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop',
      category: 'Technology',
      value: '$890K'
    },
    {
      id: 'ip-cat-002',
      title: 'Mobile App UI Design',
      owner: 'TechCorp Inc.',
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
      category: 'Design',
      value: '$125K'
    },
    {
      id: 'ip-cat-003',
      title: 'EcoTech Logo Design',
      owner: 'Design Studio LLC',
      thumbnail: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=300&fit=crop',
      category: 'Branding',
      value: '$340K'
    },
    {
      id: 'ip-cat-004',
      title: 'Gaming Character Collection',
      owner: 'GameDev Studios',
      thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop',
      category: 'Entertainment',
      value: '$275K'
    },
    {
      id: 'ip-cat-005',
      title: 'AI Medical Diagnostics',
      owner: 'MedTech Solutions',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop',
      category: 'Healthcare',
      value: '$1.2M'
    },
    {
      id: 'ip-cat-006',
      title: 'Sustainable Energy System',
      owner: 'GreenTech Inc.',
      thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=300&fit=crop',
      category: 'Technology',
      value: '$2.1M'
    }
  ];

  const categories = ['all', 'Technology', 'Design', 'Branding', 'Entertainment', 'Healthcare'];

  const filteredIPs = mockCatalogIPs.filter(ip => {
    const matchesSearch = ip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ip.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || ip.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const isIPSelected = (ipId: string) => {
    return selectedIPs.some(ip => ip.id === ipId);
  };

  const handleToggleSelection = (ip: any) => {
    if (isIPSelected(ip.id)) {
      // Remove from selection
      const updated = selectedIPs.filter(selected => selected.id !== ip.id);
      onSelectIP({ type: 'remove', ip, allSelected: updated });
    } else {
      if (selectedIPs.length < maxSelection) {
        onSelectIP({ type: 'add', ip, allSelected: [...selectedIPs, ip] });
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Browse IP Catalog</span>
            <Badge variant="outline">
              {selectedIPs.length} / {maxSelection} selected
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search and Filters */}
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search IPs by title or owner..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="h-7 text-xs"
                >
                  {category === 'all' ? 'All Categories' : category}
                </Button>
              ))}
            </div>
          </div>

          {/* IP Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredIPs.map((ip) => {
              const selected = isIPSelected(ip.id);
              const canSelect = selectedIPs.length < maxSelection || selected;

              return (
                <Card 
                  key={ip.id} 
                  className={`cursor-pointer transition-all ${
                    selected 
                      ? 'border-2 border-purple-500 shadow-lg' 
                      : canSelect 
                        ? 'hover:shadow-md border hover:border-purple-300' 
                        : 'opacity-50 cursor-not-allowed'
                  }`}
                  onClick={() => canSelect && handleToggleSelection(ip)}
                >
                  <div className="relative">
                    <img 
                      src={ip.thumbnail} 
                      alt={ip.title}
                      className="w-full h-32 object-cover rounded-t-lg"
                    />
                    {selected && (
                      <div className="absolute top-2 right-2 bg-purple-600 text-white rounded-full p-1">
                        <Check className="h-4 w-4" />
                      </div>
                    )}
                    {!canSelect && !selected && (
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center rounded-t-lg">
                        <span className="text-white text-sm font-medium">Max selections reached</span>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-3">
                    <h4 className="font-medium text-sm mb-1 line-clamp-1">{ip.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{ip.owner}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">{ip.category}</Badge>
                      <span className="text-xs font-medium text-purple-600">{ip.value}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredIPs.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No IPs found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-sm text-gray-600">
              Select up to {maxSelection} IPs to compare
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button 
                onClick={onClose}
                disabled={selectedIPs.length === 0}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Continue with {selectedIPs.length} IP{selectedIPs.length !== 1 ? 's' : ''}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default IPCatalogBrowserModal;
