
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export interface FeatureModalContent {
  icon: React.ReactNode;
  title: string;
  shortDescription: string;
  longDescription: string;
  bullets?: string[];
  demoGif?: string;
}

interface FeatureCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: FeatureModalContent | null;
}

const FeatureCardModal = ({ isOpen, onClose, feature }: FeatureCardModalProps) => {
  if (!feature) return null;
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="text-igl-purple">{feature.icon}</div>
            <DialogTitle className="text-2xl">{feature.title}</DialogTitle>
          </div>
          <DialogDescription className="text-lg text-gray-700">
            {feature.shortDescription}
          </DialogDescription>
        </DialogHeader>
        
        <div className="mt-4 space-y-4">
          <p className="text-gray-700">{feature.longDescription}</p>
          
          {feature.bullets && feature.bullets.length > 0 && (
            <ul className="list-disc pl-6 space-y-2">
              {feature.bullets.map((bullet, index) => (
                <li key={index} className="text-gray-700">{bullet}</li>
              ))}
            </ul>
          )}
          
          {feature.demoGif && (
            <div className="mt-6 rounded-lg overflow-hidden">
              <img 
                src={feature.demoGif} 
                alt={`${feature.title} demo`}
                className="w-full h-auto" 
              />
            </div>
          )}
        </div>
        
        <DialogFooter className="mt-6">
          <Button onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default FeatureCardModal;
