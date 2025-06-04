
import React from 'react';
import { Button } from '@/components/ui/button';
import { Eye, ShoppingCart, X, Loader2 } from 'lucide-react';

interface ActionButtonsProps {
  onVerify: () => void;
  onBuyIP: () => void;
  onClose: () => void;
  isVerifying: boolean;
  isBuying: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onVerify,
  onBuyIP,
  onClose,
  isVerifying,
  isBuying
}) => {
  return (
    <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 mt-6 rounded-t-lg shadow-lg">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-full">
        {/* Primary Actions */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 flex-1">
          <Button
            onClick={onVerify}
            disabled={isVerifying}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white flex-1 h-10 text-sm transition-all duration-200 hover:scale-105"
          >
            {isVerifying ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                Verify Certificate
              </>
            )}
          </Button>

          <Button
            onClick={onBuyIP}
            disabled={isBuying}
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white flex-1 h-10 text-sm transition-all duration-200 hover:scale-105"
          >
            {isBuying ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-2" />
                Buy IP License
              </>
            )}
          </Button>
        </div>

        {/* Close Button */}
        <Button
          variant="outline"
          onClick={onClose}
          size="sm"
          className="sm:w-auto h-10 text-sm border-gray-300 hover:bg-gray-50 transition-all duration-200 hover:scale-105"
        >
          <X className="h-4 w-4 mr-2" />
          Close
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;
