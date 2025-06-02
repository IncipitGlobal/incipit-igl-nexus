
import { useState, useEffect, useCallback } from 'react';

interface FieldHelpOptions {
  fieldName: string;
  helpTimeout?: number;
  autoSuggest?: boolean;
}

export const useFieldHelp = ({
  fieldName,
  helpTimeout = 10000,
  autoSuggest = true
}: FieldHelpOptions) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [focusStartTime, setFocusStartTime] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleFocus = useCallback(() => {
    setFocusStartTime(Date.now());
  }, []);

  const handleBlur = useCallback(() => {
    setFocusStartTime(null);
    setShowTooltip(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setShowTooltip(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setShowTooltip(false);
  }, []);

  // Auto-generate suggestions based on field type
  useEffect(() => {
    if (autoSuggest) {
      const newSuggestions = generateSuggestions(fieldName);
      setSuggestions(newSuggestions);
    }
  }, [fieldName, autoSuggest]);

  // Show help after user stays on field for specified time
  useEffect(() => {
    if (focusStartTime) {
      const timeoutId = setTimeout(() => {
        setShowTooltip(true);
      }, helpTimeout);

      return () => clearTimeout(timeoutId);
    }
  }, [focusStartTime, helpTimeout]);

  const getFieldHelp = useCallback(() => {
    return getHelpContent(fieldName);
  }, [fieldName]);

  return {
    fieldProps: {
      onFocus: handleFocus,
      onBlur: handleBlur,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave
    },
    showTooltip,
    suggestions,
    helpContent: getFieldHelp()
  };
};

const generateSuggestions = (fieldName: string): string[] => {
  const suggestions: Record<string, string[]> = {
    title: [
      'Original Creative Work 2024',
      'Professional Design Portfolio',
      'Innovative Brand Identity'
    ],
    description: [
      'This creative work represents original content designed for professional use.',
      'Original artwork created with modern design principles and techniques.',
      'High-quality intellectual property suitable for commercial applications.'
    ],
    brandGuidelines: [
      'Color Palette: Primary colors with hex codes, secondary colors for accents',
      'Typography: Font families, sizes, and spacing guidelines',
      'Logo Usage: Minimum sizes, clear space, and placement rules'
    ],
    usageExamples: [
      'Social media posts and stories',
      'Website headers and banners',
      'Print materials and merchandise'
    ],
    licensingConditions: [
      'Attribution required for all uses',
      'Commercial use permitted with proper licensing',
      'Modification allowed with creator approval'
    ]
  };

  return suggestions[fieldName] || [];
};

const getHelpContent = (fieldName: string): string => {
  const helpTexts: Record<string, string> = {
    title: 'Create a memorable, professional title that clearly identifies your intellectual property.',
    description: 'Provide a detailed description of your IP, including its purpose and unique features.',
    type: 'Select the appropriate IP type: Copyright for creative works, Trademark for brand elements, Creative Asset for digital content.',
    brandGuidelines: 'Define how your brand should be used, including colors, fonts, and usage rules.',
    usageExamples: 'List specific ways your IP can be used, such as marketing materials or digital platforms.',
    licensingConditions: 'Specify the terms under which others can use your IP.',
    country: 'Select the country where you want to register or where the IP was created.',
    searchCategories: 'Choose relevant categories to help others find your IP in search results.',
    trademarkClasses: 'Select the appropriate trademark classes that cover your goods or services.',
    ipOwner: 'Enter the legal name of the person or entity that owns this intellectual property.',
    socialMediaPlatform: 'Choose your primary social media platform for verification purposes.',
    socialMediaUrl: 'Provide your social media profile URL for identity verification.',
    creationDate: 'When was this intellectual property created?'
  };

  return helpTexts[fieldName] || 'Get help with this field.';
};
