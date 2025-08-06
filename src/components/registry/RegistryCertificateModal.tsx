import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-3 pb-4 border-b">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Shield className="h-6 w-6 text-primary" />
            Certificate Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-8">
          {/* Hero Section with Certificate Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative">
              <img 
                src={certificate?.image || "/placeholder.svg"} 
                alt={certificate?.title}
                className="w-full h-80 object-cover rounded-xl border shadow-lg"
              />
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Badge variant="default" className="bg-emerald-100 text-emerald-800 shadow-sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Creative Assets
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 shadow-sm">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
            </div>

            {/* Certificate Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {certificate?.title || "Revolutionary Mobile App Interface"}
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {certificate?.description || "Innovative user interface design for mobile productivity applications"}
                </p>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    Owner
                  </div>
                  <div className="font-semibold">TechCorp Inc.</div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    Registered
                  </div>
                  <div className="font-semibold">2024-01-20</div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="w-4 h-4" />
                    Certificate #
                  </div>
                  <div className="font-semibold text-primary">CA-2024-001</div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Globe className="w-4 h-4" />
                    Country
                  </div>
                  <div className="font-semibold">United States</div>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Key className="w-5 h-5 text-blue-600" />
                Verification Hash
              </h3>
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                <div className="font-mono text-sm text-blue-800 break-all">
                  CERT-A7F9D2E8B5C3
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Hash className="w-5 h-5 text-emerald-600" />
                Digital Signature
              </h3>
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                <div className="font-mono text-xs text-emerald-800 break-all">
                  SHA256:a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={onClose}
            >
              Close
            </Button>
            
            <Button 
              variant="outline" 
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            
            <Button 
              onClick={() => {
                setIsVerifying(true);
                setTimeout(() => {
                  setIsVerifying(false);
                  onVerify(certificate);
                }, 1500);
              }}
              disabled={isVerifying}
              className="flex-1"
            >
              {isVerifying ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Verifying...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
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