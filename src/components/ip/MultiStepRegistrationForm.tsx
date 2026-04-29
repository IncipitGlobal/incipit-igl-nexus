import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useMultiRoleAuth } from '@/contexts/MultiRoleAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import SmartInput from '@/components/ui/smart-input';
import { 
  Upload, 
  FileText, 
  Image, 
  Save, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Globe,
  Tag,
  File,
  X,
  Info,
  Sparkles,
  Heart,
  Copyright,
  Shield,
  Palette
} from 'lucide-react';

const MultiStepRegistrationForm: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useMultiRoleAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isDraftSaving, setIsDraftSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'copyright', // Default to copyright
    ipOwner: '',
    trademarkNumber: '',
    country: '',
    socialMediaPlatform: '',
    socialMediaUrl: '',
    trademarkClasses: [] as string[],
    searchCategories: [] as string[],
    ipImage: null as File | null,
    ipImagePreview: '' as string,
    supportingDocs: [] as File[],
    brandGuidelines: '',
    usageExamples: '',
    usageExampleImages: [] as File[],
    licensingConditions: '',
    creationDate: '',
    additionalInfo: ''
  });

  const ipTypes = [
    { value: 'copyright', label: 'Copyright', icon: Copyright, color: 'bg-blue-50 border-blue-200' },
    { value: 'trademark', label: 'Trademark', icon: Shield, color: 'bg-green-50 border-green-200' },
    { value: 'creative-asset', label: 'Creative Asset', icon: Palette, color: 'bg-purple-50 border-purple-200' }
  ];

  const countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Australia', 'Austria',
    'Bangladesh', 'Belgium', 'Brazil', 'Bulgaria', 'Canada', 'Chile', 'China',
    'Colombia', 'Croatia', 'Czech Republic', 'Denmark', 'Egypt', 'Finland',
    'France', 'Germany', 'Greece', 'Hungary', 'India', 'Indonesia', 'Ireland',
    'Israel', 'Italy', 'Japan', 'Jordan', 'Kenya', 'South Korea', 'Malaysia',
    'Mexico', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway', 'Pakistan',
    'Philippines', 'Poland', 'Portugal', 'Romania', 'Russia', 'Saudi Arabia',
    'Singapore', 'South Africa', 'Spain', 'Sweden', 'Switzerland', 'Thailand',
    'Turkey', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
    'Vietnam'
  ].sort();

  const trademarkClasses = [
    'Advertising, Business Management, Office Functions',
    'Clothing and Footwear',
    'Communications Services',
    'Computer and Software Services, Scientific Services',
    'Computer, Software, Electrical, Scientific Products',
    'Cosmetics and Cleaning Products',
    'Education, Entertainment, Sporting and Cultural Activities',
    'Fabrics and Textiles (not included in other classes)',
    'Furniture',
    'Houseware and Glass Products',
    'Insurance, Financial and Real Estate Affairs',
    'Jewelry, Precious Metals, Watches',
    'Leather Products (not clothing)',
    'Legal, Personal, and Security Services',
    'Light Beverages',
    'Meat, Fish, Poultry, and Processed Food Products',
    'Medical, Beauty, and Agricultural Services',
    'Musical Instruments',
    'Natural Agricultural Products',
    'Paper Goods and Printed Material',
    'Restaurant and Hotel Services',
    'Rubber Products',
    'Staple Foods',
    'Toys and Sporting Goods',
    'Transport, Storage, and Travel',
    'Vehicles',
    'Wines and Spirits'
  ].sort();

  // Updated search categories with new additions
  const searchCategories = [
    'Arts & Museums',
    'Automotive',
    'Celebrities & Stars',
    'Corporate',
    'Design',
    'Entertainment',
    'Fashion',
    'Gaming',
    'Home & Decor',
    'Lifestyle',
    'Pets',
    'Publishing',
    'Sports',
    'Technology',
    'Toys & Games',
    'Virtual Worlds'
  ].sort();

  // Social Media platforms for Creative Assets
  const socialMediaPlatforms = [
    'TikTok',
    'Facebook',
    'Instagram',
    'Threads',
    'X'
  ];

  // Auto-save draft
  useEffect(() => {
    const interval = setInterval(() => {
      if (formData.title || formData.description || formData.ipOwner) {
        saveDraft();
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [formData]);

  // Load draft on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('ip-registration-draft');
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        setFormData(prev => ({ ...prev, ...draft }));
        toast({
          title: "Draft loaded",
          description: "Your previously saved draft has been loaded.",
        });
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  const saveDraft = async () => {
    setIsDraftSaving(true);
    try {
      const draftData = { ...formData };
      // Remove file objects for JSON serialization
      delete draftData.ipImage;
      delete draftData.supportingDocs;
      delete draftData.usageExampleImages;
      
      localStorage.setItem('ip-registration-draft', JSON.stringify(draftData));
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('Error saving draft:', error);
    } finally {
      setIsDraftSaving(false);
    }
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.title.trim()) newErrors.title = 'IP Title is required';
      if (!formData.ipOwner.trim()) newErrors.ipOwner = 'IP Owner is required';
      if (!formData.type) newErrors.type = 'IP Type is required';
      if (!formData.description.trim()) newErrors.description = 'Description is required';
      if (!formData.ipImage) newErrors.ipImage = 'IP Image is required';
      
      // Creative Assets specific validation
      if (formData.type === 'creative-asset') {
        if (!formData.socialMediaPlatform) {
          newErrors.socialMediaPlatform = 'Social Media Platform is required for Creative Assets';
        }
        if (!formData.socialMediaUrl.trim()) {
          newErrors.socialMediaUrl = 'Social Media URL is required for Creative Assets';
        }
      }
    }
    
    if (step === 2) {
      if (!formData.country) newErrors.country = 'Country is required';
      if (formData.type === 'trademark' && formData.trademarkClasses.length === 0) {
        newErrors.trademarkClasses = 'At least one trademark class is required for trademarks';
      }
      if (formData.searchCategories.length === 0) {
        newErrors.searchCategories = 'At least one search category is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleMultiSelectToggle = (field: 'trademarkClasses' | 'searchCategories', item: string) => {
    const currentArray = formData[field] as string[];
    setFormData(prev => ({
      ...prev,
      [field]: currentArray.includes(item)
        ? currentArray.filter((i: string) => i !== item)
        : [...currentArray, item]
    }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleFileUpload = (field: string, files: FileList | null, multiple = false, maxSize = 2) => {
    if (files) {
      const maxSizeBytes = maxSize * 1024 * 1024; // Convert MB to bytes
      
      if (multiple) {
        const validFiles = Array.from(files).filter(file => {
          if (file.size > maxSizeBytes) {
            toast({
              title: "File too large",
              description: `${file.name} is larger than ${maxSize}MB limit.`,
              variant: "destructive",
            });
            return false;
          }
          return true;
        });
        
        setFormData(prev => ({
          ...prev,
          [field]: [...(prev[field as keyof typeof prev] as File[]), ...validFiles]
        }));
      } else {
        const file = files[0];
        if (file && file.size <= maxSizeBytes) {
          if (field === 'ipImage') {
            const allowedTypes = ['image/jpeg', 'image/png', 'image/bmp', 'image/gif'];
            if (!allowedTypes.includes(file.type)) {
              toast({
                title: "Invalid file type",
                description: "Please select a JPEG, PNG, BMP, or GIF image.",
                variant: "destructive",
              });
              return;
            }
            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setFormData(prev => ({ ...prev, ipImage: file, ipImagePreview: previewUrl }));
          } else {
            handleInputChange(field, file);
          }
        } else {
          toast({
            title: "File too large",
            description: `Please select a file smaller than ${maxSize}MB.`,
            variant: "destructive",
          });
        }
      }
    }
  };

  const removeFile = (field: string, fileIndex?: number) => {
    if (fileIndex !== undefined) {
      const currentFiles = formData[field as keyof typeof formData] as File[];
      const newFiles = currentFiles.filter((_, index) => index !== fileIndex);
      handleInputChange(field, newFiles);
    } else {
      if (field === 'ipImage') {
        // Clean up preview URL
        if (formData.ipImagePreview) {
          URL.revokeObjectURL(formData.ipImagePreview);
        }
        setFormData(prev => ({ ...prev, ipImage: null, ipImagePreview: '' }));
      } else {
        handleInputChange(field, null);
      }
    }
  };

  const generateCertificateNumber = () => {
    const typeCode = formData.type.toUpperCase().substring(0, 2);
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${typeCode}-${year}-${random}`;
  };

  const handleSubmit = async () => {
    // Re-validate every previous step before allowing submit
    if (!validateStep(1) || !validateStep(2)) {
      toast({
        title: "Please complete required fields",
        description: "Some required information is missing in earlier steps.",
        variant: "destructive",
      });
      return;
    }

    if (!user?.id) {
      toast({
        title: "Sign in required",
        description: "Please sign in to register an IP.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const certNumber = generateCertificateNumber();

      // Build a clean payload that mirrors the ip_assets schema
      const ipTypeMap: Record<string, string> = {
        'copyright': 'copyright',
        'trademark': 'trademark',
        'creative-asset': 'creative-asset',
      };

      const insertPayload = {
        owner_id: user.id,
        title: formData.title.trim(),
        description: formData.description.trim() || null,
        ip_type: ipTypeMap[formData.type] ?? formData.type,
        status: 'submitted',
        registration_number: certNumber,
        registration_date: formData.creationDate || new Date().toISOString().slice(0, 10),
        jurisdiction: formData.country || null,
        categories: formData.searchCategories,
        tags: formData.trademarkClasses,
        is_public: false,
        metadata: {
          ip_owner: formData.ipOwner,
          social_media_platform: formData.socialMediaPlatform || null,
          social_media_url: formData.socialMediaUrl || null,
          trademark_number: formData.trademarkNumber || null,
          brand_guidelines: formData.brandGuidelines || null,
          usage_examples: formData.usageExamples || null,
          licensing_conditions: formData.licensingConditions || null,
          additional_info: formData.additionalInfo || null,
          submitted_via: 'multi_step_form_v2',
        },
      };

      const { data: created, error: insertErr } = await (supabase as any)
        .from('ip_assets')
        .insert(insertPayload)
        .select('id, registration_number')
        .single();

      if (insertErr || !created) {
        throw insertErr ?? new Error('Failed to create IP record');
      }

      // Best-effort audit log entry — don't block the receipt if it fails
      try {
        await (supabase as any).rpc('log_ip_audit', {
          p_ip_asset_id: created.id,
          p_action: 'registered',
          p_previous_status: null,
          p_new_status: 'submitted',
          p_notes: 'IP submitted via multi-step registration form',
          p_metadata: {
            certificate_number: certNumber,
            ip_type: insertPayload.ip_type,
          },
        });
      } catch (auditErr) {
        console.warn('IP audit log failed (non-blocking):', auditErr);
      }

      localStorage.removeItem('ip-registration-draft');

      toast({
        title: "Registration submitted",
        description: `Certificate ${certNumber} created.`,
      });

      navigate(`/dashboard/ip-management/receipt/${created.id}`);
    } catch (error) {
      console.error('IP registration failed:', error);
      toast({
        title: "Submission failed",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCharacterCount = (text: string) => text.length;

  const steps = [
    { number: 1, title: 'Basic Information', icon: FileText },
    { number: 2, title: 'Classification', icon: Globe },
    { number: 3, title: 'Additional Information', icon: Upload },
    { number: 4, title: 'Review & Submit', icon: CheckCircle }
  ];

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex justify-between items-center">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step.number 
                ? 'bg-blue-600 border-blue-600 text-white' 
                : 'border-gray-300 text-gray-400'
            }`}>
              {currentStep > step.number ? (
                <CheckCircle className="h-5 w-5" />
              ) : (
                <step.icon className="h-5 w-5" />
              )}
            </div>
            <div className="ml-3 hidden md:block">
              <p className={`text-sm font-medium ${
                currentStep >= step.number ? 'text-blue-600' : 'text-gray-400'
              }`}>
                Step {step.number}
              </p>
              <p className="text-sm text-gray-600">{step.title}</p>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 ${
                currentStep > step.number ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Notice Cards */}
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Info className="h-5 w-5 text-orange-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-orange-800 mb-1">Important Notice</h4>
              <p className="text-sm text-orange-700">
                Once your IP claim is submitted for review, you cannot update or delete uploaded images or documents. 
                However, you can still modify the IP description and add more supporting documents. 
                The review process may take up to three working days.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Heart className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Maximize Your IP Value</h4>
              <p className="text-sm text-blue-700">
                Including Brand Guidelines, Usage Examples, and Licensing Conditions information is highly recommended 
                to enhance IP monetization opportunities and establish clear fair usage standards globally.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Draft Save Status */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {isDraftSaving ? (
            <div className="flex items-center text-blue-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
              <span className="text-sm">Saving draft...</span>
            </div>
          ) : (
            <div className="flex items-center text-green-600">
              <CheckCircle className="h-4 w-4 mr-2" />
              <span className="text-sm">Draft saved</span>
            </div>
          )}
        </div>
        <Button variant="outline" onClick={saveDraft} disabled={isDraftSaving}>
          <Save className="h-4 w-4 mr-2" />
          Save Draft
        </Button>
      </div>

      {/* Form Content */}
      <Card>
        <CardContent className="p-6">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              
              {/* IP Type Selection */}
              <div className="space-y-4">
                <Label>IP Type *</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ipTypes.map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <div
                        key={type.value}
                        onClick={() => handleInputChange('type', type.value)}
                        className={`cursor-pointer p-4 border-2 rounded-lg transition-all ${
                          formData.type === type.value
                            ? `${type.color} border-current`
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-center space-y-2">
                          <IconComponent className="h-8 w-8 mx-auto" />
                          <h4 className="font-medium">{type.label}</h4>
                          <p className="text-sm text-gray-600">
                            {type.value === 'copyright' && 'Protect original creative works'}
                            {type.value === 'trademark' && 'Protect brand names and logos'}
                            {type.value === 'creative-asset' && 'Protect digital creative content'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {errors.type && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.type}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <SmartInput
                    fieldName="title"
                    value={formData.title}
                    onChange={(value) => handleInputChange('title', value)}
                    placeholder="Enter the title of your intellectual property"
                    label="IP Title *"
                    required={true}
                    className={errors.title ? 'border-red-500' : ''}
                  />
                  {errors.title && (
                    <div className="flex items-center text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.title}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <SmartInput
                    fieldName="ipOwner"
                    value={formData.ipOwner}
                    onChange={(value) => handleInputChange('ipOwner', value)}
                    placeholder="Enter the name of the IP owner"
                    label="IP Owner *"
                    required={true}
                    className={errors.ipOwner ? 'border-red-500' : ''}
                  />
                  <p className="text-sm text-gray-500">
                    {formData.type === 'creative-asset' 
                      ? "Enter your first name and last name"
                      : "Use registered names from USPTO/EUIPO for trademarks when applicable"
                    }
                  </p>
                  {errors.ipOwner && (
                    <div className="flex items-center text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.ipOwner}
                    </div>
                  )}
                </div>
              </div>

              {formData.type === 'trademark' && (
                <div className="space-y-2">
                  <Label htmlFor="trademarkNumber">Trademark Registration Number (Optional)</Label>
                  <Input
                    id="trademarkNumber"
                    value={formData.trademarkNumber}
                    onChange={(e) => handleInputChange('trademarkNumber', e.target.value)}
                    placeholder="Enter trademark registration number if available"
                  />
                  <p className="text-sm text-gray-500">
                    Our AI will scan across WIPO/USPTO/EUIPO databases to verify registration
                  </p>
                </div>
              )}

              {formData.type === 'creative-asset' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="socialMediaPlatform">Social Media Platform *</Label>
                    <Select value={formData.socialMediaPlatform} onValueChange={(value) => handleInputChange('socialMediaPlatform', value)}>
                      <SelectTrigger className={errors.socialMediaPlatform ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select your primary social media platform" />
                      </SelectTrigger>
                      <SelectContent>
                        {socialMediaPlatforms.map((platform) => (
                          <SelectItem key={platform} value={platform}>
                            {platform}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-500">
                      Choose the channel with your highest follower count. Social verification can expedite the review process.
                    </p>
                    {errors.socialMediaPlatform && (
                      <div className="flex items-center text-red-600 text-sm">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.socialMediaPlatform}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <SmartInput
                      fieldName="socialMediaUrl"
                      value={formData.socialMediaUrl}
                      onChange={(value) => handleInputChange('socialMediaUrl', value)}
                      placeholder="Enter your social media profile URL"
                      label="Social Media URL *"
                      required={true}
                      className={errors.socialMediaUrl ? 'border-red-500' : ''}
                    />
                    <p className="text-sm text-gray-500">
                      Provide the full URL to your social media profile for verification
                    </p>
                    {errors.socialMediaUrl && (
                      <div className="flex items-center text-red-600 text-sm">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.socialMediaUrl}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="space-y-2">
                <SmartInput
                  fieldName="description"
                  value={formData.description}
                  onChange={(value) => handleInputChange('description', value)}
                  placeholder="Provide details about your IP, its purpose, and unique features"
                  label="Description *"
                  type="textarea"
                  required={true}
                  className={`min-h-[120px] ${errors.description ? 'border-red-500' : ''}`}
                />
                <p className="text-sm text-gray-500">
                  Describe your IP details, purpose, and unique features
                </p>
                {errors.description && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.description}
                  </div>
                )}
              </div>

              {/* IP Image Upload */}
              <div className="space-y-4">
                <Label>IP Image * (JPEG/PNG/BMP/GIF, 2MB limit)</Label>
                <div className={`border-2 border-dashed rounded-lg p-6 ${errors.ipImage ? 'border-red-500' : 'border-gray-300'}`}>
                  <div className="text-center">
                    <Image className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <label htmlFor="ip-image" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">
                          Upload IP image
                        </span>
                        <input
                          id="ip-image"
                          type="file"
                          className="sr-only"
                          accept="image/jpeg,image/png,image/bmp,image/gif"
                          onChange={(e) => handleFileUpload('ipImage', e.target.files, false, 2)}
                        />
                      </label>
                      <p className="mt-1 text-xs text-gray-500">JPEG, PNG, BMP, GIF up to 2MB</p>
                    </div>
                  </div>
                </div>
                
                {formData.ipImagePreview && (
                  <div className="mt-4">
                    <div className="relative inline-block">
                      <img 
                        src={formData.ipImagePreview} 
                        alt="IP Preview" 
                        className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute -top-2 -right-2 w-6 h-6 p-0 rounded-full"
                        onClick={() => removeFile('ipImage')}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{formData.ipImage?.name}</p>
                  </div>
                )}
                
                {errors.ipImage && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.ipImage}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="creationDate">Creation Date (Optional)</Label>
                <Input
                  id="creationDate"
                  type="date"
                  value={formData.creationDate}
                  onChange={(e) => handleInputChange('creationDate', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 2: Classification */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Classification & Categories</CardTitle>
              </CardHeader>
              
              <div className="space-y-2">
                <Label htmlFor="country">Country of Origin *</Label>
                <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                  <SelectTrigger className={errors.country ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {countries.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.country && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.country}
                  </div>
                )}
              </div>

              {formData.type === 'trademark' && (
                <div className="space-y-4">
                  <Label>Trademark Classes * (Select all that apply)</Label>
                  <div className="max-h-60 overflow-y-auto border rounded-lg p-4 space-y-2">
                    {trademarkClasses.map((trademarkClass) => (
                      <div key={trademarkClass} className="flex items-center space-x-2">
                        <Checkbox
                          id={`trademark-${trademarkClass}`}
                          checked={formData.trademarkClasses.includes(trademarkClass)}
                          onCheckedChange={() => handleMultiSelectToggle('trademarkClasses', trademarkClass)}
                        />
                        <Label
                          htmlFor={`trademark-${trademarkClass}`}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {trademarkClass}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {errors.trademarkClasses && (
                    <div className="flex items-center text-red-600 text-sm">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.trademarkClasses}
                    </div>
                  )}
                  {formData.trademarkClasses.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.trademarkClasses.map((trademarkClass) => (
                        <Badge key={trademarkClass} variant="secondary" className="text-xs">
                          {trademarkClass}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 ml-1"
                            onClick={() => handleMultiSelectToggle('trademarkClasses', trademarkClass)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-4">
                <Label>Search Categories * (Select all that apply for AI-driven analysis)</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {searchCategories.map((category) => (
                    <div
                      key={category}
                      onClick={() => handleMultiSelectToggle('searchCategories', category)}
                      className={`cursor-pointer p-3 border rounded-lg text-center transition-colors ${
                        formData.searchCategories.includes(category)
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <Tag className="h-4 w-4 mx-auto mb-1" />
                      <span className="text-sm font-medium">{category}</span>
                    </div>
                  ))}
                </div>
                {errors.searchCategories && (
                  <div className="flex items-center text-red-600 text-sm">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.searchCategories}
                  </div>
                )}
                {formData.searchCategories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.searchCategories.map((category) => (
                      <Badge key={category} variant="secondary">
                        {category}
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 ml-1"
                          onClick={() => handleMultiSelectToggle('searchCategories', category)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Additional Information */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Additional Information</CardTitle>
              </CardHeader>

              {/* Brand Guidelines */}
              <div className="space-y-4">
                <Label htmlFor="brandGuidelines">Brand Guidelines (Optional)</Label>
                <Textarea
                  id="brandGuidelines"
                  value={formData.brandGuidelines}
                  onChange={(e) => handleInputChange('brandGuidelines', e.target.value)}
                  placeholder="Describe your brand's visual identity, color palette, typography rules, logo usage guidelines, and design principles..."
                  className="min-h-[120px]"
                  maxLength={2000}
                />
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <p>Describe your brand's visual identity, color palette, typography rules, logo usage guidelines, and design principles.</p>
                  <span className={`${getCharacterCount(formData.brandGuidelines) > 2000 ? 'text-red-500' : ''}`}>
                    {getCharacterCount(formData.brandGuidelines)}/2000
                  </span>
                </div>
              </div>

              {/* Usage Examples */}
              <div className="space-y-4">
                <Label htmlFor="usageExamples">Usage Examples (Optional)</Label>
                <Textarea
                  id="usageExamples"
                  value={formData.usageExamples}
                  onChange={(e) => handleInputChange('usageExamples', e.target.value)}
                  placeholder="Explain specific use cases and applications for your IP..."
                  className="min-h-[120px]"
                  maxLength={1500}
                />
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <p>Explain specific use cases and applications for your IP (e.g., social media posts, merchandise, marketing materials).</p>
                  <span className={`${getCharacterCount(formData.usageExamples) > 1500 ? 'text-red-500' : ''}`}>
                    {getCharacterCount(formData.usageExamples)}/1500
                  </span>
                </div>

                {/* Usage Example Images */}
                <div className="space-y-4">
                  <Label>Usage Example Images (Optional - Up to 3 images)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <div className="text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4">
                        <label htmlFor="usage-example-images" className="cursor-pointer">
                          <span className="mt-2 block text-sm font-medium text-gray-900">
                            Upload usage example images
                          </span>
                          <input
                            id="usage-example-images"
                            type="file"
                            className="sr-only"
                            multiple
                            accept="image/jpeg,image/png"
                            onChange={(e) => {
                              if (formData.usageExampleImages.length < 3) {
                                handleFileUpload('usageExampleImages', e.target.files, true, 2);
                              } else {
                                toast({
                                  title: "Maximum files reached",
                                  description: "You can upload up to 3 usage example images.",
                                  variant: "destructive",
                                });
                              }
                            }}
                          />
                        </label>
                        <p className="mt-1 text-xs text-gray-500">JPG, PNG up to 2MB each (max 3 images)</p>
                      </div>
                    </div>
                  </div>
                  
                  {formData.usageExampleImages.length > 0 && (
                    <div className="grid grid-cols-3 gap-4 mt-4">
                      {formData.usageExampleImages.map((file, index) => (
                        <div key={index} className="relative">
                          <img 
                            src={URL.createObjectURL(file)} 
                            alt={`Usage Example ${index + 1}`} 
                            className="w-full h-24 object-cover rounded-lg border-2 border-gray-200"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 w-6 h-6 p-0 rounded-full"
                            onClick={() => removeFile('usageExampleImages', index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          <p className="text-xs text-gray-600 mt-1 truncate">{file.name}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Licensing Conditions */}
              <div className="space-y-4">
                <Label htmlFor="licensingConditions">Licensing Conditions (Optional)</Label>
                <Textarea
                  id="licensingConditions"
                  value={formData.licensingConditions}
                  onChange={(e) => handleInputChange('licensingConditions', e.target.value)}
                  placeholder="Specify terms of use, restrictions, attribution requirements..."
                  className="min-h-[120px]"
                  maxLength={1000}
                />
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <p>Specify terms of use, restrictions, attribution requirements, commercial usage rights, and any special conditions.</p>
                  <span className={`${getCharacterCount(formData.licensingConditions) > 1000 ? 'text-red-500' : ''}`}>
                    {getCharacterCount(formData.licensingConditions)}/1000
                  </span>
                </div>
              </div>

              {/* Supporting Documents */}
              <div className="space-y-4">
                <Label>Supporting Documents (Optional)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                  <div className="text-center">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <label htmlFor="supporting-docs" className="cursor-pointer">
                        <span className="mt-2 block text-sm font-medium text-gray-900">
                          Upload supporting files
                        </span>
                        <input
                          id="supporting-docs"
                          type="file"
                          className="sr-only"
                          multiple
                          accept=".pdf,.doc,.docx,.txt"
                          onChange={(e) => handleFileUpload('supportingDocs', e.target.files, true, 2)}
                        />
                      </label>
                      <p className="mt-1 text-xs text-gray-500">PDF, DOC, TXT up to 2MB each</p>
                    </div>
                  </div>
                </div>
                {formData.supportingDocs.length > 0 && (
                  <div className="space-y-2">
                    {formData.supportingDocs.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                        <div className="flex items-center">
                          <File className="h-5 w-5 text-gray-400 mr-2" />
                          <span className="text-sm">{file.name}</span>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile('supportingDocs', index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  placeholder="Any additional information you'd like to include"
                  className="min-h-[80px]"
                />
              </div>
            </div>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle>Review & Submit</CardTitle>
              </CardHeader>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-lg bg-gray-50">
                  <div>
                    <span className="font-medium text-gray-700">Title:</span>
                    <p className="text-gray-900">{formData.title}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <p className="text-gray-900">{formData.type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Owner:</span>
                    <p className="text-gray-900">{formData.ipOwner}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Country:</span>
                    <p className="text-gray-900">{formData.country}</p>
                  </div>
                </div>

                {formData.type === 'trademark' && formData.trademarkNumber && (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <span className="font-medium text-gray-700">Trademark Registration Number:</span>
                    <p className="text-gray-900">{formData.trademarkNumber}</p>
                  </div>
                )}

                {formData.type === 'creative-asset' && (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="font-medium text-gray-700">Social Media Platform:</span>
                        <p className="text-gray-900">{formData.socialMediaPlatform}</p>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Social Media URL:</span>
                        <p className="text-gray-900">{formData.socialMediaUrl}</p>
                      </div>
                    </div>
                  </div>
                )}

                {formData.type === 'trademark' && formData.trademarkClasses.length > 0 && (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <span className="font-medium text-gray-700">Trademark Classes:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {formData.trademarkClasses.map((trademarkClass) => (
                        <Badge key={trademarkClass} variant="secondary" className="text-xs">
                          {trademarkClass}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="p-4 border rounded-lg bg-gray-50">
                  <span className="font-medium text-gray-700">Search Categories:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {formData.searchCategories.map((category) => (
                      <Badge key={category} variant="secondary" className="text-xs">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-gray-50">
                  <span className="font-medium text-gray-700">Description:</span>
                  <p className="text-gray-900 mt-1">{formData.description}</p>
                </div>

                {(formData.brandGuidelines || formData.usageExamples || formData.licensingConditions) && (
                  <div className="p-4 border rounded-lg bg-gray-50">
                    <span className="font-medium text-gray-700">Additional Information:</span>
                    <div className="mt-2 space-y-2">
                      {formData.brandGuidelines && <p className="text-sm">✓ Brand Guidelines provided</p>}
                      {formData.usageExamples && <p className="text-sm">✓ Usage Examples provided</p>}
                      {formData.licensingConditions && <p className="text-sm">✓ Licensing Conditions provided</p>}
                    </div>
                  </div>
                )}

                <div className="p-4 border rounded-lg bg-blue-50">
                  <h4 className="font-medium text-blue-900 mb-2">Certificate Filing Statement</h4>
                  <p className="text-sm text-blue-800">
                    We hereby acknowledge the filing of the eligible work, which may represent a certificate issued by a local, national IP authority or a creative artwork, and issue this Certificate of Filing. This tamper-proof certificate confirms the ownership of the copyright, intellectual property, and trademark associated with the submitted file. It grants rights for licensing, management, monetization, tokenization, and AI-related features within IGL Nexus.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={currentStep === 1 ? () => navigate('/dashboard/ip-management') : handlePrevious}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {currentStep === 1 ? 'Cancel' : 'Previous'}
        </Button>
        
        {currentStep < 4 ? (
          <Button onClick={handleNext}>
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting…' : 'Submit Application'}
            <CheckCircle className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default MultiStepRegistrationForm;
