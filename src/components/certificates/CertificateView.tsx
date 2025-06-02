
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Eye, Shield, QrCode, Award, Sparkles } from 'lucide-react';

interface CertificateData {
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
  ipImage?: string;
}

interface CertificateViewProps {
  certificate: CertificateData;
  isPreview?: boolean;
}

const CertificateView: React.FC<CertificateViewProps> = ({ certificate, isPreview = false }) => {
  const handleDownload = () => {
    console.log('Downloading certificate:', certificate.id);
  };

  const handleVerify = () => {
    window.open(`/verify/${certificate.id}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto">
      {!isPreview && (
        <div className="flex justify-end space-x-4 mb-6">
          <Button variant="outline" onClick={handleVerify}>
            <Eye className="h-4 w-4 mr-2" />
            Verify Certificate
          </Button>
          <Button onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>
      )}

      <Card className="bg-gradient-to-br from-slate-50 to-blue-50 border-2 border-blue-200 shadow-2xl overflow-hidden">
        <CardContent className="p-0">
          {/* Modern Header with Gradient */}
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

          {/* Main Content Area */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* IP Image with Modern Frame */}
              <div className="lg:col-span-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-4 border-white shadow-lg p-4 h-72 flex items-center justify-center">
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

              {/* Certificate Details with Modern Layout */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{certificate.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{certificate.description}</p>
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
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="font-semibold text-gray-800 block">Issue Date</span>
                        <p className="text-gray-700">{new Date(certificate.issuedDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 block">Valid Until</span>
                        <p className="text-gray-700">{new Date(certificate.validUntil).toLocaleDateString()}</p>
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

            {/* Security Features with Modern Cards */}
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
                  <div className="bg-white rounded-lg p-3 inline-block">
                    <QrCode className="h-12 w-12 text-gray-400" />
                  </div>
                  <p className="text-xs text-purple-700 mt-2">Scan to verify</p>
                </div>
              </div>
            </div>

            {/* Modern Footer with Authority Seal */}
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
                    and is cryptographically secured in our secure vault.
                  </p>
                  <p className="text-xs text-gray-400">
                    Certificate ID: {certificate.id} • Powered by Supabase Vault
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CertificateView;
