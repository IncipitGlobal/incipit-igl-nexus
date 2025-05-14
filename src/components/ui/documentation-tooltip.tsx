
import React, { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

interface DocumentationTooltipProps {
  title?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  maxWidth?: string;
}

const DocumentationTooltip = ({ 
  title, 
  children, 
  icon, 
  className = "", 
  maxWidth = "max-w-xs" 
}: DocumentationTooltipProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <TooltipProvider>
      <Tooltip open={isOpen} onOpenChange={setIsOpen}>
        <TooltipTrigger asChild>
          <button 
            className={`inline-flex items-center justify-center rounded-full focus:outline-none ${className}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {icon || <HelpCircle className="h-4 w-4 text-igl-purple opacity-80" />}
          </button>
        </TooltipTrigger>
        <TooltipContent 
          side="top" 
          className={`p-4 ${maxWidth} bg-white shadow-lg rounded-lg border border-gray-100`}
        >
          {title && <h5 className="text-sm font-semibold mb-1">{title}</h5>}
          <div className="text-xs text-gray-600">
            {children}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default DocumentationTooltip;
