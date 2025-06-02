
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Download, Eye, Shield, CheckCircle, Clock, AlertTriangle, Globe, Settings } from 'lucide-react';

interface Certificate {
  id: string;
  title: string;
  type: string;
  status: string;
  filedDate: string;
  approvedDate?: string;
  mintedDate?: string;
  certificateNumber: string;
  description: string;
  categories: string[];
  country: string;
  ipImage?: string;
}

interface CertificateCardGridViewProps {
  certificate: Certificate;
  onViewCertificate: (certificate: Certificate) => void;
  onMintCertificate: (certificate: Certificate) => void;
  onDownload: (certificate: Certificate) => void;
  onManage?: (certificate: Certificate) => void;
}

const CertificateCardGridView: React.FC<CertificateCardGridViewProps> = ({
  certificate,
  onViewCertificate,
  onMintCertificate,
  onDownload,
  onManage
}) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'minted':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'approved':
        return <Shield className="h-4 w-4 text-blue-500" />;
      case 'submitted':
      case 'under_review':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'rejected':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'minted':
        return 'bg-green-100 text-green-800';
      case 'approved':
        return 'bg-blue-100 text-blue-800';
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800';
      case 'under_review':
        return 'bg-orange-100 text-orange-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusDisplayText = (status: string) => {
    switch (status) {
      case 'under_review':
        return 'Under Review';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="relative">
          <div className="h-40 bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center">
            {certificate.ipImage ? (
              <img
                src={certificate.ipImage}
                alt={certificate.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-4">
                <Shield className="h-12 w-12 text-blue-300 mx-auto mb-2" />
                <span className="text-sm text-blue-500">No image available</span>
              </div>
            )}
          </div>
          <Badge
            className={`absolute top-3 right-3 ${getStatusBadgeColor(certificate.status)} flex items-center gap-1`}
          >
            {getStatusIcon(certificate.status)}
            {getStatusDisplayText(certificate.status)}
          </Badge>
        </div>
        
        <div className="p-4">
          <div className="mb-3">
            <h3 className="font-bold text-lg mb-1 line-clamp-1" title={certificate.title}>
              {certificate.title}
            </h3>
            <p className="text-sm text-gray-600 line-clamp-2" title={certificate.description}>
              {certificate.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            <Badge variant="outline" className="text-xs">
              {certificate.type}
            </Badge>
            {certificate.categories.slice(0, 2).map((category) => (
              <Badge key={category} variant="secondary" className="text-xs">
                {category}
              </Badge>
            ))}
            {certificate.categories.length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{certificate.categories.length - 2}
              </Badge>
            )}
          </div>
          
          <div className="flex justify-between text-xs text-gray-500 mb-3">
            <div className="flex items-center">
              <Globe className="h-3 w-3 mr-1" />
              {certificate.country}
            </div>
            <div className="flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              {new Date(certificate.filedDate).toLocaleDateString()}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <Button 
              size="sm" 
              variant="outline"
              className="w-full"
              onClick={() => onViewCertificate(certificate)}
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            {certificate.status === 'approved' ? (
              <Button 
                size="sm" 
                onClick={() => onMintCertificate(certificate)}
                className="w-full"
              >
                Mint
              </Button>
            ) : certificate.status === 'minted' ? (
              <Button 
                size="sm" 
                onClick={() => onDownload(certificate)}
                className="w-full"
              >
                <Download className="h-3 w-3 mr-1" />
                Download
              </Button>
            ) : (certificate.status === 'submitted' || certificate.status === 'under_review') && onManage ? (
              <Button 
                size="sm" 
                onClick={() => onManage(certificate)}
                className="w-full"
                variant="secondary"
              >
                <Settings className="h-3 w-3 mr-1" />
                Manage
              </Button>
            ) : (
              <Button 
                size="sm" 
                disabled
                variant="outline"
                className="w-full opacity-50"
              >
                Processing
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CertificateCardGridView;
