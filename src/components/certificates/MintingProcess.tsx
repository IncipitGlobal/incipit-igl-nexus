
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import { Award, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface MintingProcessProps {
  certificateId: string;
  onMintingComplete: (certificateData: any) => void;
  onError: (error: string) => void;
}

const MintingProcess: React.FC<MintingProcessProps> = ({ 
  certificateId, 
  onMintingComplete, 
  onError 
}) => {
  const [isMinting, setIsMinting] = useState(false);
  const [mintingStage, setMintingStage] = useState('');
  const [progress, setProgress] = useState(0);

  const mintingStages = [
    { stage: 'Validating application...', duration: 800 },
    { stage: 'Generating certificate hash...', duration: 700 },
    { stage: 'Creating digital signature...', duration: 800 },
    { stage: 'Finalizing certificate...', duration: 700 }
  ];

  const handleMinting = async () => {
    setIsMinting(true);
    setProgress(0);

    try {
      let currentProgress = 0;
      
      for (let i = 0; i < mintingStages.length; i++) {
        const stage = mintingStages[i];
        setMintingStage(stage.stage);
        
        // Simulate processing time
        await new Promise(resolve => {
          const startTime = Date.now();
          const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const stageProgress = Math.min((elapsed / stage.duration) * 100, 100);
            const totalProgress = currentProgress + (stageProgress / mintingStages.length);
            setProgress(totalProgress);
            
            if (elapsed >= stage.duration) {
              clearInterval(interval);
              resolve(true);
            }
          }, 50);
        });
        
        currentProgress += 100 / mintingStages.length;
      }

      // Generate certificate data
      const certificateData = {
        id: certificateId,
        mintedAt: new Date().toISOString(),
        verificationHash: generateVerificationHash(),
        digitalSignature: generateDigitalSignature(),
        qrCode: generateQRCode(certificateId),
        validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1 year
      };

      setProgress(100);
      setMintingStage('Certificate minted successfully!');
      
      // Show success animation
      setTimeout(() => {
        toast({
          title: "Certificate Minted Successfully!",
          description: "Your IP certificate has been minted and is now ready for download.",
        });
        onMintingComplete(certificateData);
        setIsMinting(false);
      }, 500);

    } catch (error) {
      toast({
        title: "Minting Failed",
        description: "There was an error minting your certificate. Please try again.",
        variant: "destructive",
      });
      onError("Minting process failed");
      setIsMinting(false);
    }
  };

  const generateVerificationHash = () => {
    return 'CERT-' + Math.random().toString(36).substring(2, 15).toUpperCase();
  };

  const generateDigitalSignature = () => {
    return 'SIG-' + Math.random().toString(36).substring(2, 20).toUpperCase();
  };

  const generateQRCode = (certId: string) => {
    return `https://certiflow.com/verify/${certId}`;
  };

  if (isMinting) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
            <span>Minting Certificate</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-sm text-gray-600 mb-2">{mintingStage}</div>
            <Progress value={progress} className="w-full h-3" />
            <div className="text-xs text-gray-500 mt-1">{Math.round(progress)}% complete</div>
          </div>
          
          {progress === 100 && (
            <div className="text-center animate-fade-in">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2 animate-scale-in" />
              <p className="text-green-600 font-medium">Certificate minted successfully!</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="text-center">
      <Button onClick={handleMinting} className="bg-blue-600 hover:bg-blue-700">
        <Award className="h-4 w-4 mr-2" />
        Mint Certificate
      </Button>
    </div>
  );
};

export default MintingProcess;
