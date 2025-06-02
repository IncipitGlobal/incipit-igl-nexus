
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, FileText, Image as ImageIcon, Scale } from 'lucide-react';

interface AdditionalInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'brand-guidelines' | 'usage-examples' | 'licensing-conditions';
  title: string;
  content: string;
  images?: string[];
}

const AdditionalInfoModal: React.FC<AdditionalInfoModalProps> = ({
  isOpen,
  onClose,
  type,
  title,
  content,
  images = []
}) => {
  const getIcon = () => {
    switch (type) {
      case 'brand-guidelines':
        return <FileText className="h-6 w-6 text-blue-600" />;
      case 'usage-examples':
        return <ImageIcon className="h-6 w-6 text-green-600" />;
      case 'licensing-conditions':
        return <Scale className="h-6 w-6 text-purple-600" />;
      default:
        return <FileText className="h-6 w-6 text-gray-600" />;
    }
  };

  const getGradientClass = () => {
    switch (type) {
      case 'brand-guidelines':
        return 'from-blue-50 to-blue-100 border-blue-200';
      case 'usage-examples':
        return 'from-green-50 to-green-100 border-green-200';
      case 'licensing-conditions':
        return 'from-purple-50 to-purple-100 border-purple-200';
      default:
        return 'from-gray-50 to-gray-100 border-gray-200';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3 text-xl">
            {getIcon()}
            <span>{title}</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 mt-6">
          {/* Content */}
          {content && (
            <div className={`bg-gradient-to-r ${getGradientClass()} rounded-lg p-6 border`}>
              <h3 className="font-semibold text-lg mb-4">Description</h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {content}
                </p>
              </div>
            </div>
          )}

          {/* Images for Usage Examples */}
          {type === 'usage-examples' && images.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center">
                <ImageIcon className="h-5 w-5 mr-2 text-green-600" />
                Example Images
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Usage Example ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="text-white text-sm font-medium">Example {index + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!content && images.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="mb-4">{getIcon()}</div>
              <p>No {title.toLowerCase()} information provided.</p>
            </div>
          )}
        </div>

        {/* Close button */}
        <div className="flex justify-end mt-6 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AdditionalInfoModal;
