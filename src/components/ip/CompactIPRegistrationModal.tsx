
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  AlertCircle, 
  CheckCircle, 
  Wallet,
  Sparkles,
  FileText,
  ArrowRight,
  Coins
} from "lucide-react";

interface CompactIPRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentBalance: number;
  isProcessing?: boolean;
}

export const CompactIPRegistrationModal: React.FC<CompactIPRegistrationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  currentBalance,
  isProcessing = false
}) => {
  const registrationCost = 50;
  const insufficientFunds = currentBalance < registrationCost;
  const remainingBalance = currentBalance - registrationCost;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] p-0 overflow-hidden">
        {/* Compact Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Register New IP
            </DialogTitle>
            <DialogDescription className="text-blue-100 text-sm">
              Secure your intellectual property with blockchain certification
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-4 space-y-4">
          {/* Cost & Balance Section */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center">
                <Coins className="h-4 w-4 mr-2 text-blue-600" />
                <span className="font-semibold text-gray-900">Registration Cost</span>
              </div>
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs">
                Premium
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">IP Certificate</span>
                <span className="font-bold text-blue-600">{registrationCost} IGL</span>
              </div>
              <div className="flex justify-between items-center text-sm border-t border-blue-200 pt-2">
                <span className="text-gray-600">Your Balance</span>
                <span className={`font-bold ${insufficientFunds ? 'text-red-600' : 'text-green-600'}`}>
                  {currentBalance} IGL
                </span>
              </div>
              {!insufficientFunds && (
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">After Registration</span>
                  <span className="font-bold text-green-600">{remainingBalance} IGL</span>
                </div>
              )}
            </div>
          </div>

          {/* Status Message */}
          {insufficientFunds ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-red-900 text-sm">Insufficient Balance</h4>
                  <p className="text-xs text-red-700 mt-1">
                    You need {registrationCost - currentBalance} more IGL to complete registration.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-green-900 text-sm">Ready to Register</h4>
                  <p className="text-xs text-green-700 mt-1">
                    Your IP will be blockchain-verified and globally accessible.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Benefits */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg">
            <h4 className="font-semibold mb-2 flex items-center text-sm">
              <Sparkles className="h-3 w-3 mr-2" />
              What You Get
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center">
                <Shield className="h-3 w-3 mr-1" />
                <span>Blockchain Protection</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-3 w-3 mr-1" />
                <span>Global Verification</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="p-4 pt-0">
          <div className="flex w-full space-x-3">
            <Button 
              variant="outline" 
              onClick={onClose}
              className="flex-1"
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button 
              onClick={onConfirm} 
              disabled={insufficientFunds || isProcessing}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              {isProcessing ? (
                "Processing..."
              ) : (
                <>
                  Confirm
                  <ArrowRight className="h-3 w-3 ml-1" />
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
