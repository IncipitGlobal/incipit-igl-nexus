
import React, { useState } from "react";
import { 
  X, 
  Maximize2, 
  ChevronUp, 
  ChevronDown, 
  BarChart3, 
  Trash2 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface IP {
  id: string;
  title: string;
  thumbnail: string;
  rank?: number;
  revenue?: number;
}

interface IPComparisonTrayProps {
  selectedIPs: IP[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

const IPComparisonModal: React.FC<{ selectedIPs: IP[] }> = ({ selectedIPs }) => {
  // Sample comparison data
  const ipData = selectedIPs.map(ip => ({
    ...ip,
    marketValue: Math.floor(Math.random() * 20 + 5) + 'M',
    brmValue: Math.floor(Math.random() * 80 + 20) + 'K',
    categoryType: ['Entertainment', 'Fashion', 'Gaming'][Math.floor(Math.random() * 3)],
    trademarkClass: Math.floor(Math.random() * 30 + 1),
    countryOfOrigin: ['USA', 'Japan', 'UK', 'China'][Math.floor(Math.random() * 4)],
    totalProductCategories: Math.floor(Math.random() * 20 + 2),
    totalSales: '$' + (Math.floor(Math.random() * 900 + 100) + 'K'),
    licensedProducts: Math.floor(Math.random() * 150 + 10),
    averagePrice: '$' + (Math.floor(Math.random() * 90 + 10) + '.99'),
  }));
  
  return (
    <div className="bg-white p-4 rounded-lg overflow-y-auto max-h-[80vh]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {ipData.map((ip, index) => (
          <div key={ip.id} className="border rounded-lg overflow-hidden">
            <div className="bg-gray-50 p-3 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md overflow-hidden bg-gray-200">
                  <img src={ip.thumbnail} alt={ip.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-medium text-sm">{ip.title}</h3>
              </div>
            </div>
            
            <div className="p-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Market Position & Value</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Rank:</span>
                      <span className="font-medium">{ip.rank || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">IP Market Value:</span>
                      <span className="font-medium">{ip.marketValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">BRM Value:</span>
                      <span className="font-medium">{ip.brmValue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Category Type:</span>
                      <span className="font-medium">{ip.categoryType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Trademark Class:</span>
                      <span className="font-medium">{ip.trademarkClass}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Country of Origin:</span>
                      <span className="font-medium">{ip.countryOfOrigin}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2 border-t">
                  <h4 className="text-sm font-medium text-gray-500 mb-2">Product & Licensing Performance</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Product Categories:</span>
                      <span className="font-medium">{ip.totalProductCategories}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Co-Branded Sales:</span>
                      <span className="font-medium">{ip.totalSales}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Licensed Products:</span>
                      <span className="font-medium">{ip.licensedProducts}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Average Price:</span>
                      <span className="font-medium">{ip.averagePrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const IPComparisonTray: React.FC<IPComparisonTrayProps> = ({ selectedIPs, onRemove, onClear }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 transition-all duration-300 ${isCollapsed ? 'h-12' : 'h-32'}`}>
      <div className="container mx-auto flex items-center justify-between h-12 px-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="size-4 text-purple-600" />
          <span className="font-medium">IP Comparison ({selectedIPs.length}/3)</span>
        </div>
        
        <div className="flex items-center gap-2">
          {!isCollapsed && (
            <>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Maximize2 className="size-4" /> Compare
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl w-[95%]">
                  <DialogHeader>
                    <DialogTitle>IP Asset Comparison</DialogTitle>
                  </DialogHeader>
                  <IPComparisonModal selectedIPs={selectedIPs} />
                </DialogContent>
              </Dialog>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onClear}
                className="gap-1"
              >
                <Trash2 className="size-4" /> Clear
              </Button>
            </>
          )}
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8" 
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </Button>
        </div>
      </div>
      
      {!isCollapsed && (
        <div className="flex items-center gap-4 p-4 overflow-x-auto">
          {selectedIPs.map((ip) => (
            <div 
              key={ip.id}
              className="flex-shrink-0 w-48 h-16 rounded-lg border bg-gray-50 flex items-center p-2 gap-2"
            >
              <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-200">
                <img 
                  src={ip.thumbnail} 
                  alt={ip.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{ip.title}</p>
                {ip.rank && (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-gray-500">Rank:</span>
                    <span className="text-xs font-medium">{ip.rank}</span>
                  </div>
                )}
              </div>
              
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 text-gray-400 hover:text-gray-700"
                onClick={() => onRemove(ip.id)}
              >
                <X className="size-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IPComparisonTray;
