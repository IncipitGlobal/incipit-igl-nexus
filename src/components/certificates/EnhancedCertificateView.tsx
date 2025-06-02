
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Eye, 
  Shield, 
  QrCode, 
  Award, 
  Sparkles, 
  Calendar,
  Globe,
  FileText,
  Image as ImageIcon,
  File,
  Scale
} from 'lucide-react';
import AdditionalInfoModal from './AdditionalInfoModal';

interface EnhancedCertificateData {
  id: string;
  title: string;
  type: string;
  description: string;
  applicant: string;
  certificateNumber: string;
  issuedDate: string;
  validUntil: string;
  verificationHash: string;
  digitalSignature: string;
  qrCode: string;
  country: string;
  categories: string[];
  ipImage?: string;
  brandGuidelines?: string;
  usageExamples?: string;
  usageExampleImages?: string[];
  licensingConditions?: string;
}

interface EnhancedCertificateViewProps {
  certificate: EnhancedCertificateData;
  isPreview?: boolean;
}

const EnhancedCertificateView: React.FC<EnhancedCertificateViewProps> = ({ 
  certificate, 
  isPreview = false 
}) => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: '' as 'brand-guidelines' | 'usage-examples' | 'licensing-conditions',
    title: '',
    content: ''
  });

  const handleDownload = (type: string) => {
    if (type === 'certificate') {
      // Generate PDF excluding additional info
      generateCertificatePDF();
    } else {
      console.log(`Downloading ${type} for certificate:`, certificate.id);
    }
  };

  const generateCertificatePDF = () => {
    // Create a clean version of the certificate for PDF download
    const certificateElement = document.getElementById('certificate-content');
    if (certificateElement) {
      // Hide additional downloads section for PDF generation
      const additionalSection = document.getElementById('additional-downloads');
      if (additionalSection) {
        additionalSection.style.display = 'none';
      }

      // Here you would implement actual PDF generation
      // For now, we'll just show a toast
      console.log('Generating PDF without additional information...');
      
      // Restore the hidden section
      if (additionalSection) {
        additionalSection.style.display = 'block';
      }
    }
  };

  const handleVerify = () => {
    window.open(`/verify/${certificate.id}`, '_blank');
  };

  const openModal = (type: 'brand-guidelines' | 'usage-examples' | 'licensing-conditions') => {
    let title = '';
    let content = '';

    switch (type) {
      case 'brand-guidelines':
        title = 'Brand Guidelines';
        content = certificate.brandGuidelines || '';
        break;
      case 'usage-examples':
        title = 'Usage Examples';
        content = certificate.usageExamples || '';
        break;
      case 'licensing-conditions':
        title = 'Licensing Conditions';
        content = certificate.licensingConditions || '';
        break;
    }

    setModalState({
      isOpen: true,
      type,
      title,
      content
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      type: '' as any,
      title: '',
      content: ''
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      {!isPreview && (
        <div className="flex justify-end space-x-4 mb-6">
          <Button variant="outline" onClick={handleVerify}>
            <Eye className="h-4 w-4 mr-2" />
            Verify Certificate
          </Button>
          <Button onClick={() => handleDownload('certificate')}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      )}

      <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-blue-200 shadow-2xl overflow-hidden">
        <CardContent className="p-0" id="certificate-content">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <div className="relative">
                  <Shield className="h-16 w-16 text-white" />
                  <Sparkles className="h-6 w-6 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
                </div>
              </div>
              
              <h1 className="text-4xl font-bold mb-2">CERTIFLOW</h1>
              <p className="text-blue-100 text-lg">Digital IP Certificate Authority</p>
              
              <div className="mt-6 bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <h2 className="text-2xl font-bold uppercase tracking-wide">
                  Certificate of {certificate.type}
                </h2>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* IP Image */}
              <div className="lg:col-span-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-4 border-white shadow-lg p-4 h-80 flex items-center justify-center">
                    {certificate.ipImage ? (
                      <img 
                        src={certificate.ipImage} 
                        alt="IP Asset" 
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="text-center text-gray-500">
                        <Award className="h-20 w-20 mx-auto mb-4 text-gray-400" />
                        <p className="text-lg font-medium">IP Asset</p>
                        <p className="text-sm">Protected Creation</p>
                      </div>
                    )}
                  </div>
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full p-2">
                    <Shield className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{certificate.title}</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">{certificate.description}</p>
                      
                      {/* Categories */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {certificate.categories.map((category) => (
                          <Badge key={category} variant="secondary" className="bg-blue-100 text-blue-800">
                            {category}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      VERIFIED
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div className="space-y-4">
                      <div>
                        <span className="font-semibold text-gray-800 block">Certificate Number</span>
                        <p className="text-blue-600 font-mono text-lg">{certificate.certificateNumber}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Issued To</span>
                        <p className="text-gray-700 text-lg">{certificate.applicant}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Type</span>
                        <p className="text-gray-700">{certificate.type}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Country</span>
                        <p className="text-gray-700 flex items-center">
                          <Globe className="h-4 w-4 mr-1" />
                          {certificate.country}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="font-semibold text-gray-800 block">Issue Date</span>
                        <p className="text-gray-700 flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(certificate.issuedDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Valid Until</span>
                        <p className="text-gray-700 flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(certificate.validUntil).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Status</span>
                        <p className="text-green-600 font-semibold">ACTIVE</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificate Filing Statement */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 mb-8 border border-blue-200">
              <h4 className="text-lg font-bold text-blue-900 mb-3 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Certificate Filing Statement
              </h4>
              <p className="text-blue-800 leading-relaxed">
                We hereby acknowledge the filing of the eligible work, which may represent a certificate issued by a local, national IP authority or a creative artwork, and issue this Certificate of Filing. This tamper-proof certificate confirms the ownership of the copyright, intellectual property, and trademark associated with the submitted file. It grants rights for licensing, management, monetization, optimization, banking, tokenization, and AI-related features within Incipit Global.
              </p>
            </div>

            {/* Security Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="text-center">
                  <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-blue-900 mb-2">Verification Hash</h4>
                  <p className="text-xs font-mono text-blue-700 break-all">{certificate.verificationHash}</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="text-center">
                  <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <Award className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-green-900 mb-2">Digital Signature</h4>
                  <p className="text-xs font-mono text-green-700 break-all">{certificate.digitalSignature}</p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <div className="text-center">
                  <div className="bg-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <h4 className="font-bold text-purple-900 mb-2">QR Verification</h4>
                  <div className="bg-white rounded-lg p-3 inline-block mb-2">
                    <QrCode className="h-12 w-12 text-gray-400" />
                  </div>
                  <p className="text-xs text-purple-700">Scan to verify</p>
                </div>
              </div>
            </div>

            {/* Additional Information Section - Clickable Elements */}
            {(certificate.brandGuidelines || certificate.usageExamples || certificate.licensingConditions) && (
              <div className="bg-gray-50 rounded-2xl p-6 mb-8" id="additional-downloads">
                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Download className="h-5 w-5 mr-2" />
                  Additional Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {certificate.brandGuidelines && (
                    <Button 
                      variant="outline" 
                      className="w-full h-auto p-4 flex-col items-start text-left"
                      onClick={() => openModal('brand-guidelines')}
                    >
                      <div className="flex items-center w-full mb-2">
                        <FileText className="h-5 w-5 mr-2 text-blue-600" />
                        <span className="font-medium">Brand Guidelines</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        View brand identity, visual guidelines, and design principles
                      </p>
                    </Button>
                  )}
                  {certificate.usageExamples && (
                    <Button 
                      variant="outline" 
                      className="w-full h-auto p-4 flex-col items-start text-left"
                      onClick={() => openModal('usage-examples')}
                    >
                      <div className="flex items-center w-full mb-2">
                        <ImageIcon className="h-5 w-5 mr-2 text-green-600" />
                        <span className="font-medium">Usage Examples</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        View approved use cases and application examples
                      </p>
                    </Button>
                  )}
                  {certificate.licensingConditions && (
                    <Button 
                      variant="outline" 
                      className="w-full h-auto p-4 flex-col items-start text-left"
                      onClick={() => openModal('licensing-conditions')}
                    >
                      <div className="flex items-center w-full mb-2">
                        <Scale className="h-5 w-5 mr-2 text-purple-600" />
                        <span className="font-medium">Licensing Conditions</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        View licensing terms, restrictions, and usage rights
                      </p>
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl p-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">OFFICIAL DIGITAL CERTIFICATE</p>
                    <p className="text-gray-300 text-sm">Certiflow Authority • Digitally Secured</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-gray-300 mb-2">
                    This certificate verifies intellectual property registration 
                    and is cryptographically secured.
                  </p>
                  <p className="text-xs text-gray-400">
                    Certificate ID: {certificate.id} • Powered by Certiflow
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal for Additional Information */}
      <AdditionalInfoModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        type={modalState.type}
        title={modalState.title}
        content={modalState.content}
        images={modalState.type === 'usage-examples' ? certificate.usageExampleImages : undefined}
      />
    </div>
  );
};

export default EnhancedCertificateView;
