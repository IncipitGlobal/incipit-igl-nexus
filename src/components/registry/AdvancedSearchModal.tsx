import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  DollarSign,
  Target,
  Brain,
  Sparkles
} from 'lucide-react';
import { format } from 'date-fns';

interface AdvancedSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdvancedSearchModal: React.FC<AdvancedSearchModalProps> = ({ isOpen, onClose }) => {
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [fromDateOpen, setFromDateOpen] = useState(false);
  const [toDateOpen, setToDateOpen] = useState(false);
  const [valueRange, setValueRange] = useState([0, 1000000]);
  const [filters, setFilters] = useState({
    ipType: '',
    category: '',
    country: '',
    verificationStatus: '',
    ownerType: '',
  });

  const handleSearch = () => {
    console.log('Advanced search with filters:', { filters, dateRange, valueRange });
    // Implement search logic here
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-primary" />
            Advanced AI Analytics Search
          </DialogTitle>
          <DialogDescription>
            Use AI-powered filters to find the perfect IP match
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* AI-Powered Quick Suggestions */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-5 w-5 text-purple-600" />
                <h3 className="font-semibold">AI Recommendations</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="cursor-pointer hover:bg-primary/90">Trending This Month</Badge>
                <Badge className="cursor-pointer hover:bg-primary/90">High Market Value</Badge>
                <Badge className="cursor-pointer hover:bg-primary/90">Recently Verified</Badge>
                <Badge className="cursor-pointer hover:bg-primary/90">Similar to Your Profile</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Basic Filters */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ipType">IP Type</Label>
              <Select value={filters.ipType} onValueChange={(value) => setFilters({ ...filters, ipType: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="copyright">Copyright</SelectItem>
                  <SelectItem value="trademark">Trademark</SelectItem>
                  <SelectItem value="creative">Creative Assets</SelectItem>
                  <SelectItem value="patent">Patent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={filters.category} onValueChange={(value) => setFilters({ ...filters, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="corporate">Corporate</SelectItem>
                  <SelectItem value="entertainment">Entertainment</SelectItem>
                  <SelectItem value="fashion">Fashion</SelectItem>
                  <SelectItem value="gaming">Gaming</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="country">Country</Label>
              <Select value={filters.country} onValueChange={(value) => setFilters({ ...filters, country: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="ca">Canada</SelectItem>
                  <SelectItem value="jp">Japan</SelectItem>
                  <SelectItem value="de">Germany</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="verification">Verification Status</Label>
              <Select value={filters.verificationStatus} onValueChange={(value) => setFilters({ ...filters, verificationStatus: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="all">All</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date Range */}
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <CalendarIcon className="h-4 w-4" />
              Registration Date Range
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Popover open={fromDateOpen} onOpenChange={setFromDateOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.from ? format(dateRange.from, 'PPP') : 'From date'}
                  </Button>
                </PopoverTrigger>
              <PopoverContent className="w-auto p-0 pointer-events-auto z-50" align="start">
                  <Calendar
                    mode="single"
                    selected={dateRange.from}
                    onSelect={(date) => {
                      setDateRange({ ...dateRange, from: date });
                      setFromDateOpen(false);
                    }}
                    initialFocus
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>

              <Popover open={toDateOpen} onOpenChange={setToDateOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.to ? format(dateRange.to, 'PPP') : 'To date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 pointer-events-auto z-50" align="start">
                  <Calendar
                    mode="single"
                    selected={dateRange.to}
                    onSelect={(date) => {
                      setDateRange({ ...dateRange, to: date });
                      setToDateOpen(false);
                    }}
                    initialFocus
                    disabled={(date) => dateRange.from ? date < dateRange.from : false}
                    className="pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Market Value Range */}
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4" />
              Estimated Market Value Range
            </Label>
            <div className="space-y-4">
              <Slider
                value={valueRange}
                onValueChange={setValueRange}
                max={1000000}
                step={10000}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${valueRange[0].toLocaleString()}</span>
                <span>${valueRange[1].toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* AI-Powered Insights */}
          <Card className="bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Brain className="h-5 w-5 text-blue-600 mt-1" />
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900 mb-2">AI Search Tips</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• IPs with verification scores above 8.5 tend to have 40% higher market value</li>
                    <li>• Technology category shows 25% year-over-year growth</li>
                    <li>• Recent registrations (last 90 days) have 3x more licensing opportunities</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSearch}>
              <Search className="h-4 w-4 mr-2" />
              Search with AI
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AdvancedSearchModal;