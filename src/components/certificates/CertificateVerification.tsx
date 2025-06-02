
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Search,
  Calendar,
  User,
  Hash,
  Download,
  Eye
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface VerificationResult {
  isValid: boolean;
  certificate: {
    id: string;
    title: string;
    type: string;
    owner: string;
    issuedDate: string;
    validUntil: string;
    certificateNumber: string;
    digitalSignature: string;
    verificationHash: string;
  };
}

const CertificateVerification: React.FC = () => {
  const [certificateNumber, setCertificateNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  const handleVerification = async () => {
    if (!certificateNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter a certificate number",
        variant: "destructive"
      });
      return;
    }

    setIsVerifying(true);

    // Simulate verification process
    setTimeout(() => {
      // Mock verification result
      const mockResult: VerificationResult = {
        isValid: true,
        certificate: {
          id: '1',
          title: 'Revolutionary Mobile App Interface',
          type: 'Creative Asset',
          owner: 'TechCorp Inc.',
          issuedDate: '2024-01-20',
          validUntil: '2025-01-20',
          certificateNumber: certificateNumber,
          digitalSignature: 'SHA256:a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6',
          verificationHash: 'CERT-A7F9D2E8B5C3'
        }
      };

      setVerificationResult(mockResult);
      setIsVerifying(false);
      
      if (mockResult.isValid) {
        toast({
          title: "Certificate Verified",
          description: "This certificate is authentic and valid.",
        });
      }
    }, 2000);
  };

  const handleViewDetails = () => {
    setShowDetailsDialog(true);
  };

  return (
    <div className="space-y-6">
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900 flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Certificate Verification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-800 mb-4">
            Have a certificate number or QR code? Verify its authenticity instantly.
          </p>
          <div className="flex space-x-4">
            <Input 
              placeholder="Enter certificate number..."
              value={certificateNumber}
              onChange={(e) => setCertificateNumber(e.target.value)}
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleVerification()}
            />
            <Button 
              onClick={handleVerification}
              disabled={isVerifying}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isVerifying ? (
                <>
                  <Search className="h-4 w-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Verify
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {verificationResult && (
        <Card className={verificationResult.isValid ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3 mb-4">
                {verificationResult.isValid ? (
                  <>
                    <CheckCircle className="h-8 w-8 text-green-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-green-900">Certificate Verified</h3>
                      <p className="text-green-700">This certificate is authentic and valid</p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-8 w-8 text-red-600" />
                    <div>
                      <h3 className="text-lg font-semibold text-red-900">Verification Failed</h3>
                      <p className="text-red-700">This certificate could not be verified</p>
                    </div>
                  </>
                )}
              </div>
              
              {verificationResult.isValid && (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Valid
                </Badge>
              )}
            </div>

            {verificationResult.isValid && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Title:</span>
                    <p className="text-gray-900">{verificationResult.certificate.title}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <p className="text-gray-900">{verificationResult.certificate.type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Owner:</span>
                    <p className="text-gray-900 flex items-center">
                      <User className="h-3 w-3 mr-1" />
                      {verificationResult.certificate.owner}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Issued:</span>
                    <p className="text-gray-900 flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {verificationResult.certificate.issuedDate}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center text-green-600">
                        <Hash className="h-4 w-4 mr-1" />
                        <span>Hash: {verificationResult.certificate.verificationHash}</span>
                      </div>
                      <div className="flex items-center text-blue-600">
                        <Shield className="h-4 w-4 mr-1" />
                        <span>Digitally Signed</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={handleViewDetails}>
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Certificate Details Dialog */}
      <Dialog open={showDetailsDialog} onOpenChange={setShowDetailsDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Certificate Details</DialogTitle>
          </DialogHeader>
          {verificationResult?.isValid && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Certificate Number:</span>
                  <p className="text-gray-900 font-mono">{verificationResult.certificate.certificateNumber}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Valid Until:</span>
                  <p className="text-gray-900">{verificationResult.certificate.validUntil}</p>
                </div>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Digital Signature:</span>
                <p className="text-xs text-gray-600 font-mono break-all bg-gray-100 p-2 rounded">
                  {verificationResult.certificate.digitalSignature}
                </p>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center text-green-800">
                  <Shield className="h-5 w-5 mr-2" />
                  <span className="font-medium">Security Features</span>
                </div>
                <ul className="text-sm text-green-700 mt-2 space-y-1">
                  <li>• Cryptographic hash verification</li>
                  <li>• Digital signature validation</li>
                  <li>• Tamper-proof design</li>
                  <li>• Secure vault storage</li>
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CertificateVerification;
