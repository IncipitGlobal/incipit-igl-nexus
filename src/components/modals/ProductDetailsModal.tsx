import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { 
  Calendar, 
  MapPin, 
  TrendingUp, 
  Users, 
  ExternalLink,
  Download,
  Heart
} from 'lucide-react';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    licensee: string;
    releaseDate: string;
    markets: string[];
    sales: string;
  } | null;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  isOpen,
  onClose,
  product
}) => {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Licensed Product Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Image */}
          <div>
            <AspectRatio ratio={4/3}>
              <img 
                src={product.image} 
                alt={product.name} 
                className="object-cover w-full h-full rounded-lg" 
              />
            </AspectRatio>
          </div>
          
          {/* Product Information */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Active License
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Licensee:</span>
                <span className="font-medium">{product.licensee}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Release Date:</span>
                <span className="font-medium">{new Date(product.releaseDate).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Markets:</span>
                <div className="flex flex-wrap gap-1">
                  {product.markets.map((market, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {market}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">Total Sales:</span>
                <span className="font-bold text-green-600">{product.sales}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Performance Metrics */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold mb-4">Performance Metrics</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">8.5</div>
              <div className="text-sm text-blue-600">Market Rating</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">94%</div>
              <div className="text-sm text-green-600">Customer Satisfaction</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-600">12K</div>
              <div className="text-sm text-purple-600">Units Sold</div>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-orange-600">4.2</div>
              <div className="text-sm text-orange-600">Growth Rate</div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button className="flex-1">
            <Heart className="w-4 h-4 mr-2" />
            Add to Favorites
          </Button>
          <Button variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button variant="outline" className="flex-1">
            <ExternalLink className="w-4 h-4 mr-2" />
            View Store
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};