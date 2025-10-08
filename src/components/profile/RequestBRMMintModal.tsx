import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Coins, 
  Award,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface RequestBRMMintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RequestBRMMintModal: React.FC<RequestBRMMintModalProps> = ({
  isOpen,
  onClose
}) => {
  const [formData, setFormData] = useState({
    ipAsset: '',
    brmAmount: '',
    businessCase: '',
    projectedRevenue: '',
    marketAnalysis: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const brmInfo = {
    currentBalance: '0 BRM',
    conversionRate: '1 BRM = $1,000 USD equivalent',
    minimumMint: '100 BRM',
    processingTime: '5-7 business days'
  };

  const requirements = [
    'Verified IP ownership documentation',
    'Market valuation report (less than 6 months old)',
    'Business case demonstrating IP monetization potential',
    'Projected revenue analysis',
    'Compliance with BRM minting guidelines'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.ipAsset || !formData.brmAmount || !formData.businessCase) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const amount = parseInt(formData.brmAmount);
    if (isNaN(amount) || amount < 100) {
      toast({
        title: "Invalid Amount",
        description: "Minimum BRM minting amount is 100 BRM.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "BRM Minting Request Submitted",
        description: `Your request for ${formData.brmAmount} BRM has been submitted for review. You'll receive a notification within 2-3 business days.`
      });
      onClose();
      setFormData({
        ipAsset: '',
        brmAmount: '',
        businessCase: '',
        projectedRevenue: '',
        marketAnalysis: ''
      });
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Coins className="h-6 w-6 text-purple-600" />
            <span>Request BRM Minting</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* BRM Info Card */}
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-purple-900 mb-2">Brand Reward Money (BRM)</h3>
                  <p className="text-sm text-purple-700 mb-3">
                    BRM is a value-backed token representing your IP's market worth. Mint BRM to unlock liquidity 
                    and access exclusive IP marketplace features.
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-purple-600 font-medium">Current Balance:</span>
                      <p className="font-bold">{brmInfo.currentBalance}</p>
                    </div>
                    <div>
                      <span className="text-purple-600 font-medium">Conversion Rate:</span>
                      <p className="font-bold">{brmInfo.conversionRate}</p>
                    </div>
                    <div>
                      <span className="text-purple-600 font-medium">Minimum Mint:</span>
                      <p className="font-bold">{brmInfo.minimumMint}</p>
                    </div>
                    <div>
                      <span className="text-purple-600 font-medium">Processing Time:</span>
                      <p className="font-bold">{brmInfo.processingTime}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-medium">Minting Requirements</h4>
              </div>
              <ul className="space-y-2">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Request Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="ipAsset">IP Asset <span className="text-red-500">*</span></Label>
              <Input
                id="ipAsset"
                placeholder="Enter your IP asset name or ID"
                value={formData.ipAsset}
                onChange={(e) => handleInputChange('ipAsset', e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                The intellectual property you want to use as collateral for BRM minting
              </p>
            </div>

            <div>
              <Label htmlFor="brmAmount">BRM Amount to Mint <span className="text-red-500">*</span></Label>
              <div className="relative">
                <Input
                  id="brmAmount"
                  type="number"
                  min="100"
                  placeholder="Minimum 100 BRM"
                  value={formData.brmAmount}
                  onChange={(e) => handleInputChange('brmAmount', e.target.value)}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Badge variant="outline" className="text-purple-600">BRM</Badge>
                </div>
              </div>
              {formData.brmAmount && parseInt(formData.brmAmount) >= 100 && (
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Estimated value: ${(parseInt(formData.brmAmount) * 1000).toLocaleString()} USD
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="businessCase">Business Case <span className="text-red-500">*</span></Label>
              <Textarea
                id="businessCase"
                placeholder="Describe how you plan to monetize this IP and why you're requesting BRM minting..."
                value={formData.businessCase}
                onChange={(e) => handleInputChange('businessCase', e.target.value)}
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="projectedRevenue">Projected Revenue</Label>
              <Input
                id="projectedRevenue"
                placeholder="Enter projected annual revenue from this IP"
                value={formData.projectedRevenue}
                onChange={(e) => handleInputChange('projectedRevenue', e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="marketAnalysis">Market Analysis</Label>
              <Textarea
                id="marketAnalysis"
                placeholder="Provide market analysis supporting your IP's valuation..."
                value={formData.marketAnalysis}
                onChange={(e) => handleInputChange('marketAnalysis', e.target.value)}
                rows={3}
              />
            </div>
          </div>

          {/* Warning */}
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <p className="font-medium mb-1">Important Notice</p>
                  <p>
                    BRM minting requests are subject to review and approval by our IP valuation team. 
                    The final minted amount may differ based on independent IP assessment. Processing 
                    time is typically 5-7 business days.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Submitting...
                </>
              ) : (
                <>
                  <Coins className="h-4 w-4 mr-2" />
                  Submit Request
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RequestBRMMintModal;
