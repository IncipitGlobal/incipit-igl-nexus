
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  Hash,
  Calendar,
  Share2,
  Loader2,
  QrCode,
  Smartphone,
  X
} from 'lucide-react';
import { verifyAuthenticity, generateVerificationUrl, type VerificationResult } from '@/services/verificationService';
import QRCodeGenerator from './QRCodeGenerator';

interface CertificateVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificateId: string;
  certificateTitle: string;
}

const CertificateVerificationModal: React.FC<CertificateVerificationModalProps> = ({
  isOpen,
  onClose,
  certificateId,
  certificateTitle
}) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [showQRCode, setShowQRCode] = useState(false);

  const handleVerifyNow = async () => {
    setIsVerifying(true);
    try {
      const result = await verifyAuthenticity(certificateId);
      setVerificationResult(result);
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleShareVerification = () => {
    const verificationUrl = generateVerificationUrl(certificateId);
    navigator.clipboard.writeText(verificationUrl);
    alert('Verification link copied to clipboard!');
  };

  const getStatusIcon = (status: boolean) => {
    return status ? (
      <CheckCircle className="h-5 w-5 text-green-600" />
    ) : (
      <XCircle className="h-5 w-5 text-red-600" />
    );
  };

  const getStatusColor = (status: boolean) => {
    return status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center">
              <Shield className="h-6 w-6 mr-2 text-blue-600" />
              Certificate Verification
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{certificateTitle}</h3>
            <p className="text-sm text-gray-600">Certificate ID: {certificateId}</p>
          </div>

          {!verificationResult && !showQRCode && (
            <div className="space-y-4">
              <p className="text-center text-gray-600">
                Choose your verification method:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer border-2 hover:border-blue-300" onClick={handleVerifyNow}>
                  <CardContent className="p-6 text-center">
                    <div className="flex flex-col items-center space-y-3">
                      {isVerifying ? (
                        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
                      ) : (
                        <div className="bg-blue-100 p-3 rounded-full">
                          <Shield className="h-12 w-12 text-blue-600" />
                        </div>
                      )}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          {isVerifying ? 'Verifying...' : 'Verify Now'}
                        </h4>
                        <p className="text-sm text-gray-600">Comprehensive verification</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="hover:shadow-lg transition-shadow duration-200 cursor-pointer border-2 hover:border-green-300" onClick={() => setShowQRCode(true)}>
                  <CardContent className="p-6 text-center">
                    <div className="flex flex-col items-center space-y-3">
                      <div className="bg-green-100 p-3 rounded-full">
                        <QrCode className="h-12 w-12 text-green-600" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">Get QR Code</h4>
                        <p className="text-sm text-gray-600">Mobile verification</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {showQRCode && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">QR Code Verification</h4>
                <Button variant="outline" size="sm" onClick={() => setShowQRCode(false)}>
                  Back
                </Button>
              </div>
              
              <QRCodeGenerator 
                certificateId={certificateId}
                onShare={handleShareVerification}
              />
              
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center text-gray-600">
                  <Smartphone className="h-4 w-4 mr-2" />
                  <span className="text-sm">Scan with mobile device to verify certificate</span>
                </div>
                <Button variant="outline" onClick={handleShareVerification} className="animate-pulse">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Verification Link
                </Button>
              </div>
            </div>
          )}

          {verificationResult && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold">Verification Report</h4>
                <Badge className={getStatusColor(verificationResult.isValid)}>
                  {verificationResult.isValid ? 'VERIFIED' : 'INVALID'}
                </Badge>
              </div>

              {/* Verification Checks */}
              <Card>
                <CardContent className="p-4">
                  <h5 className="font-semibold mb-4">Security Checks</h5>
                  <div className="space-y-3">
                    {[
                      { label: 'Certificate Valid', status: verificationResult.certificateValid },
                      { label: 'Digital Signature', status: verificationResult.digitalSignatureVerified },
                      { label: 'Database Confirmed', status: verificationResult.databaseConfirmed },
                      { label: 'Integrity Check', status: verificationResult.notTampered },
                      { label: 'Status Valid', status: verificationResult.statusValid },
                      { label: 'Ownership Verified', status: verificationResult.ownershipVerified }
                    ].map((check, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded hover:bg-gray-50 transition-colors">
                        <span className="text-sm">{check.label}</span>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(check.status)}
                          <span className="text-sm font-medium">
                            {check.status ? 'Valid' : 'Failed'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Certificate Details */}
              <Card>
                <CardContent className="p-4">
                  <h5 className="font-semibold mb-4">Certificate Details</h5>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700 flex items-center">
                        <Hash className="h-3 w-3 mr-1" />
                        Certificate Number:
                      </span>
                      <p className="text-gray-600">{verificationResult.details.certificateNumber}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 flex items-center">
                        <User className="h-3 w-3 mr-1" />
                        Owner:
                      </span>
                      <p className="text-gray-600">{verificationResult.details.owner}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Issue Date:
                      </span>
                      <p className="text-gray-600">{new Date(verificationResult.details.issueDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        Expiration:
                      </span>
                      <p className="text-gray-600">{new Date(verificationResult.details.expirationDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        Last Verified:
                      </span>
                      <p className="text-gray-600">{new Date(verificationResult.details.lastVerified).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Status:</span>
                      <Badge className={`ml-2 ${verificationResult.details.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {verificationResult.details.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setShowQRCode(true)} className="flex-1">
                  <QrCode className="h-4 w-4 mr-2" />
                  Get QR Code
                </Button>
                <Button variant="outline" onClick={handleShareVerification} className="flex-1">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Verification
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateVerificationModal;
