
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

interface CertificateCardListViewProps {
  certificate: Certificate;
  onViewCertificate: (certificate: Certificate) => void;
  onMintCertificate: (certificate: Certificate) => void;
  onDownload: (certificate: Certificate) => void;
  onManage?: (certificate: Certificate) => void;
}

const CertificateCardListView: React.FC<CertificateCardListViewProps> = ({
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
      <CardContent className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* IP Image */}
          <div className="md:w-28 h-28 bg-gradient-to-r from-blue-100 to-indigo-100 flex items-center justify-center rounded-lg flex-shrink-0">
            {certificate.ipImage ? (
              <img
                src={certificate.ipImage}
                alt={certificate.title}
                className="w-full h-full object-cover rounded-lg"
              />
            ) : (
              <div className="text-center p-2">
                <Shield className="h-8 w-8 text-blue-300 mx-auto mb-1" />
                <span className="text-xs text-blue-500">No image</span>
              </div>
            )}
          </div>
          
          {/* Content */}
          <div className="flex-1 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-bold text-lg line-clamp-1" title={certificate.title}>
                  {certificate.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 gap-3">
                  <span># {certificate.certificateNumber}</span>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(certificate.filedDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-3 w-3 mr-1" />
                    {certificate.country}
                  </div>
                </div>
              </div>
              
              <Badge
                className={`${getStatusBadgeColor(certificate.status)} flex items-center gap-1 whitespace-nowrap`}
              >
                {getStatusIcon(certificate.status)}
                {getStatusDisplayText(certificate.status)}
              </Badge>
            </div>
            
            <p className="text-sm text-gray-600 line-clamp-1 mb-3" title={certificate.description}>
              {certificate.description}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">
                  {certificate.type}
                </Badge>
                {certificate.categories.map((category) => (
                  <Badge key={category} variant="secondary" className="text-xs">
                    {category}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2 mt-2 sm:mt-0">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onViewCertificate(certificate)}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  View
                </Button>
                {certificate.status === 'approved' ? (
                  <Button 
                    size="sm" 
                    onClick={() => onMintCertificate(certificate)}
                  >
                    Mint
                  </Button>
                ) : certificate.status === 'minted' ? (
                  <Button 
                    size="sm" 
                    onClick={() => onDownload(certificate)}
                  >
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                ) : (certificate.status === 'submitted' || certificate.status === 'under_review') && onManage ? (
                  <Button 
                    size="sm" 
                    onClick={() => onManage(certificate)}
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
                    className="opacity-50"
                  >
                    Processing
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CertificateCardListView;
