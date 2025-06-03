
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  X, 
  Shield, 
  Eye, 
  Download, 
  Calendar,
  User,
  Globe,
  FileText,
  CheckCircle,
  Key,
  Hash
} from 'lucide-react';

interface RegistryCertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: any;
  onVerify: (certificate: any) => void;
}

const RegistryCertificateModal: React.FC<RegistryCertificateModalProps> = ({
  isOpen,
  onClose,
  certificate,
  onVerify
}) => {
  const [isVerifying, setIsVerifying] = useState(false);

  if (!certificate) return null;

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      onVerify(certificate);
      setIsVerifying(false);
    }, 1000);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Copyright': return <Hash className="h-4 w-4" />;
      case 'Trademark': return <FileText className="h-4 w-4" />;
      case 'Creative Assets': return <Eye className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Copyright': return 'bg-purple-100 text-purple-800';
      case 'Trademark': return 'bg-orange-100 text-orange-800';
      case 'Creative Assets': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span>Certificate Details</span>
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Certificate Image and Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={certificate.thumbnail}
                alt={certificate.title}
                className="w-full h-64 object-cover rounded-lg border"
              />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{certificate.title}</h3>
                <p className="text-gray-600">{certificate.description}</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Badge className={getTypeColor(certificate.type)}>
                  {getTypeIcon(certificate.type)}
                  <span className="ml-1">{certificate.type}</span>
                </Badge>
                {certificate.verified && (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Certificate Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <User className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Owner</span>
              </div>
              <p className="font-semibold text-gray-900">{certificate.owner}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Registered</span>
              </div>
              <p className="font-semibold text-gray-900">{certificate.mintedDate}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <FileText className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Certificate #</span>
              </div>
              <p className="font-semibold text-blue-600 font-mono text-sm">{certificate.certificateNumber}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Globe className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Country</span>
              </div>
              <p className="font-semibold text-gray-900">{certificate.country}</p>
            </div>
          </div>

          {/* Security Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Key className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900">Verification Hash</span>
              </div>
              <p className="text-sm font-mono text-blue-800 bg-blue-100 p-2 rounded break-all">
                {certificate.verificationHash}
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="font-medium text-green-900">Digital Signature</span>
              </div>
              <p className="text-sm font-mono text-green-800 bg-green-100 p-2 rounded break-all">
                {certificate.digitalSignature}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button 
              onClick={handleVerify}
              disabled={isVerifying}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isVerifying ? (
                <>
                  <Shield className="h-4 w-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Verify Certificate
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RegistryCertificateModal;
