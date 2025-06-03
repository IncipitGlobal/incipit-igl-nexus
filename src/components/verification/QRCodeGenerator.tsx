
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Copy } from 'lucide-react';
import { generateVerificationUrl } from '@/services/verificationService';

interface QRCodeGeneratorProps {
  certificateId: string;
  onShare: () => void;
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({ certificateId, onShare }) => {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        setIsLoading(true);
        const verificationUrl = generateVerificationUrl(certificateId);
        
        // Simple QR code generation using a service
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(verificationUrl)}`;
        setQrCodeDataUrl(qrCodeUrl);
      } catch (error) {
        console.error('Failed to generate QR code:', error);
      } finally {
        setIsLoading(false);
      }
    };

    generateQRCode();
  }, [certificateId]);

  const copyToClipboard = () => {
    const verificationUrl = generateVerificationUrl(certificateId);
    navigator.clipboard.writeText(verificationUrl);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            {isLoading ? (
              <div className="w-64 h-64 bg-gray-100 animate-pulse rounded-lg flex items-center justify-center">
                <span className="text-gray-500">Generating QR Code...</span>
              </div>
            ) : (
              <img 
                src={qrCodeDataUrl} 
                alt="Verification QR Code" 
                className="w-64 h-64 border border-gray-200 rounded-lg"
              />
            )}
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium">Certificate Verification QR Code</p>
            <p className="text-xs text-gray-600">
              Scan this code with any QR reader to verify the certificate authenticity
            </p>
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" onClick={copyToClipboard} className="flex-1">
              <Copy className="h-4 w-4 mr-2" />
              Copy Link
            </Button>
            <Button variant="outline" onClick={onShare} className="flex-1">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QRCodeGenerator;
