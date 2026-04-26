
import React, { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useFieldHelp } from '@/hooks/useFieldHelp';
import { 
  HelpCircle, 
  Lightbulb, 
  Check, 
  X, 
  AlertCircle,
  Sparkles 
} from 'lucide-react';

interface SmartInputProps {
  fieldName: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'input' | 'textarea';
  validation?: (value: string) => string | null;
  className?: string;
  label?: string;
  required?: boolean;
  maxLength?: number;
}

const SmartInput: React.FC<SmartInputProps> = ({
  fieldName,
  value,
  onChange,
  placeholder,
  type = 'input',
  validation,
  className = '',
  label,
  required = false,
  maxLength
}) => {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  const { 
    fieldProps, 
    showTooltip, 
    suggestions, 
    helpContent 
  } = useFieldHelp({ 
    fieldName, 
    helpTimeout: 10000, 
    autoSuggest: true 
  });

  // Handle real-time validation
  useEffect(() => {
    if (validation && value) {
      const error = validation(value);
      setValidationError(error);
    } else {
      setValidationError(null);
    }
  }, [value, validation]);

  // Handle typing debounce
  const handleChange = (newValue: string) => {
    onChange(newValue);
    setIsTyping(true);
    
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    
    typingTimeout.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const applySuggestion = (suggestion: string) => {
    onChange(suggestion);
    setShowSuggestions(false);
  };

  const enhancedFieldProps = {
    ...fieldProps,
    onFocus: () => {
      fieldProps.onFocus();
      setShowSuggestions(true);
    },
    onBlur: () => {
      // Delay hiding suggestions to allow clicking on them
      setTimeout(() => {
        setShowSuggestions(false);
        fieldProps.onBlur();
      }, 200);
    }
  };

  const InputComponent = type === 'textarea' ? Textarea : Input;
  const hasError = validationError || (required && !value.trim());
  const hasSuccess = value.trim() && !hasError;

  return (
    <div className="relative space-y-2">
      {label && (
        <label className="text-sm font-medium text-gray-700 flex items-center space-x-2">
          <span>{label} {required && <span className="text-red-500">*</span>}</span>
          {showTooltip && (
            <div className="relative">
              <HelpCircle className="h-4 w-4 text-blue-500 cursor-help" />
              <Card className="absolute bottom-full left-0 mb-2 w-64 z-10 shadow-lg">
                <CardContent className="p-3">
                  <p className="text-xs text-gray-600">{helpContent}</p>
                </CardContent>
              </Card>
            </div>
          )}
        </label>
      )}
      
      <div className="relative">
        <InputComponent
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={placeholder}
          className={`${className} ${hasError ? 'border-red-500' : hasSuccess ? 'border-green-500' : ''} pr-10`}
          maxLength={maxLength}
          {...enhancedFieldProps}
        />
        
        {/* Status indicators */}
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
          {isTyping && <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />}
          {hasError && <AlertCircle className="h-4 w-4 text-red-500" />}
          {hasSuccess && <Check className="h-4 w-4 text-green-500" />}
          {suggestions.length > 0 && !showSuggestions && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={() => setShowSuggestions(true)}
            >
              <Lightbulb className="h-3 w-3 text-yellow-500" />
            </Button>
          )}
        </div>
      </div>

      {/* Character count for fields with maxLength */}
      {maxLength && (
        <div className="text-xs text-gray-500 text-right">
          {value.length}/{maxLength} characters
        </div>
      )}

      {/* Validation error */}
      {validationError && (
        <div className="flex items-center space-x-1 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>{validationError}</span>
        </div>
      )}

      {/* Required field error */}
      {required && !value.trim() && !validationError && (
        <div className="flex items-center space-x-1 text-red-600 text-sm">
          <AlertCircle className="h-4 w-4" />
          <span>This field is required</span>
        </div>
      )}

      {/* AI Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <Card className="absolute top-full left-0 right-0 z-20 shadow-lg mt-1">
          <CardContent className="p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Sparkles className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-medium text-gray-700">AI Suggestions</span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 ml-auto"
                onClick={() => setShowSuggestions(false)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-2">
              {suggestions.slice(0, 3).map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer"
                  onClick={() => applySuggestion(suggestion)}
                >
                  <span className="text-sm text-gray-700 flex-1">{suggestion}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-green-600"
                  >
                    <Check className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SmartInput;
