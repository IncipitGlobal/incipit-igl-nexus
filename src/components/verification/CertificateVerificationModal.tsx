
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Shield, CheckCircle2, XCircle, ScanLine, Copy } from 'lucide-react';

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
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);

  const handleVerify = async () => {
    if (!verificationCode.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate verification process
    setTimeout(() => {
      const isValid = verificationCode.includes(certificateId) || 
                     verificationCode.includes('CERT-') ||
                     verificationCode.includes('SHA256:');
      
      setVerificationResult({
        isValid,
        timestamp: new Date().toISOString(),
        hash: verificationCode,
        certificateId,
        details: isValid ? 'Certificate is authentic and valid' : 'Invalid verification code'
      });
      setIsVerifying(false);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-blue-600" />
            <span>Certificate Verification</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">{certificateTitle}</h3>
            <p className="text-sm text-gray-600">Certificate ID: {certificateId}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter verification code, hash, or digital signature:
              </label>
              <div className="flex space-x-2">
                <Input
                  placeholder="Paste verification code here..."
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  onClick={handleVerify}
                  disabled={isVerifying || !verificationCode.trim()}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isVerifying ? (
                    <>
                      <ScanLine className="h-4 w-4 mr-2 animate-spin" />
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
            </div>

            {verificationResult && (
              <div className={`p-4 rounded-lg border ${
                verificationResult.isValid 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center space-x-2 mb-3">
                  {verificationResult.isValid ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600" />
                  )}
                  <span className={`font-medium ${
                    verificationResult.isValid ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {verificationResult.isValid ? 'Verification Successful' : 'Verification Failed'}
                  </span>
                </div>
                
                <p className={`text-sm mb-3 ${
                  verificationResult.isValid ? 'text-green-700' : 'text-red-700'
                }`}>
                  {verificationResult.details}
                </p>

                {verificationResult.isValid && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between bg-white p-2 rounded border">
                      <span className="text-xs font-mono text-gray-600">
                        {verificationResult.hash}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(verificationResult.hash)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <Badge className="bg-green-500 text-white">
                      Verified at {new Date(verificationResult.timestamp).toLocaleString()}
                    </Badge>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateVerificationModal;
