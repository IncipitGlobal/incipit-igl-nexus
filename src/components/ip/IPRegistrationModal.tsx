
import React, { useState } from "react";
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
import { Card, CardContent } from "@/components/ui/card";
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

interface IPRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  currentBalance: number;
  isProcessing?: boolean;
}

export const IPRegistrationModal: React.FC<IPRegistrationModalProps> = ({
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
      <DialogContent className="sm:max-w-[600px] p-0 overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center">
              <div className="bg-white/20 p-2 rounded-lg mr-3">
                <FileText className="h-6 w-6" />
              </div>
              Register New IP Certificate
            </DialogTitle>
            <DialogDescription className="text-blue-100 mt-2">
              Secure your intellectual property with blockchain-verified certification
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-6 space-y-6">
          {/* Cost Breakdown Card */}
          <Card className="border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Coins className="h-5 w-5 mr-2 text-blue-600" />
                  Registration Cost
                </h3>
                <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  Premium Service
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-blue-200">
                  <span className="text-gray-600">IP Certificate Registration</span>
                  <span className="font-bold text-blue-600">{registrationCost} IGL</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-blue-200">
                  <span className="text-gray-600">Blockchain Verification</span>
                  <span className="text-green-600 font-medium">Included</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-blue-200">
                  <span className="text-gray-600">Global IP Registry Access</span>
                  <span className="text-green-600 font-medium">Included</span>
                </div>
                <div className="flex justify-between items-center py-2 font-bold text-lg">
                  <span className="text-gray-900">Total Cost</span>
                  <span className="text-blue-600">{registrationCost} IGL</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Wallet Balance Section */}
          <Card className={`border-2 ${insufficientFunds ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center">
                  <Wallet className={`h-5 w-5 mr-2 ${insufficientFunds ? 'text-red-600' : 'text-green-600'}`} />
                  Your Wallet Balance
                </h3>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${insufficientFunds ? 'text-red-600' : 'text-green-600'}`}>
                    {currentBalance.toLocaleString()} IGL
                  </div>
                  <div className="text-sm text-gray-600">
                    ≈ ${(currentBalance * 0.05).toFixed(2)} USD
                  </div>
                </div>
              </div>

              {!insufficientFunds && (
                <div className="bg-white border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Balance after registration:</span>
                    <span className="font-bold text-green-600">{remainingBalance.toLocaleString()} IGL</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Warning or Success Message */}
          {insufficientFunds ? (
            <Card className="border-2 border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-red-900 mb-1">Insufficient Balance</h4>
                    <p className="text-sm text-red-700">
                      You need {registrationCost - currentBalance} more IGL to complete this registration. 
                      Please top up your wallet to continue.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-green-900 mb-1">Ready to Register</h4>
                    <p className="text-sm text-green-700">
                      Your balance is sufficient for IP registration. Once confirmed, your certificate 
                      will be blockchain-verified and globally accessible.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Benefits Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2 flex items-center">
              <Sparkles className="h-4 w-4 mr-2" />
              What You Get
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                <span>Blockchain Protection</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 mr-2" />
                <span>Global Verification</span>
              </div>
              <div className="flex items-center">
                <FileText className="h-4 w-4 mr-2" />
                <span>Digital Certificate</span>
              </div>
              <div className="flex items-center">
                <Sparkles className="h-4 w-4 mr-2" />
                <span>Premium Features</span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="p-6 pt-0">
          <div className="flex w-full space-x-4">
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
                  Confirm Registration
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
