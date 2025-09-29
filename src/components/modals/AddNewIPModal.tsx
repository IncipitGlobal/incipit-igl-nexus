import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Upload, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Music, 
  Code, 
  Palette,
  Plus,
  X,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddNewIPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddNewIPModal: React.FC<AddNewIPModalProps> = ({
  isOpen,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    title: '',
    description: '',
    category: '',
    subcategory: '',
    tags: [] as string[],
    
    // IP Details
    ipType: '',
    creationDate: '',
    creators: [''],
    location: '',
    
    // Legal Information
    ownershipType: '',
    copyrightStatus: '',
    patentStatus: '',
    trademarkStatus: '',
    
    // Commercial Information
    commercialUse: false,
    licensingTerms: '',
    estimatedValue: '',
    
    // Files and Documentation
    files: [] as File[],
    
    // Verification
    agreementAccepted: false
  });

  const { toast } = useToast();
  const [newTag, setNewTag] = useState('');

  const steps = [
    { id: 1, title: 'Basic Information', icon: FileText },
    { id: 2, title: 'IP Details', icon: Palette },
    { id: 3, title: 'Legal Status', icon: AlertCircle },
    { id: 4, title: 'Commercial Terms', icon: CheckCircle },
    { id: 5, title: 'Upload Files', icon: Upload },
    { id: 6, title: 'Review & Submit', icon: CheckCircle }
  ];

  const ipCategories = [
    { value: 'creative', label: 'Creative Assets', subcategories: ['Art & Design', 'Music', 'Literature', 'Photography', 'Video Content'] },
    { value: 'technology', label: 'Technology', subcategories: ['Software', 'Hardware', 'Algorithms', 'Databases'] },
    { value: 'business', label: 'Business IP', subcategories: ['Brand Identity', 'Trade Secrets', 'Business Methods', 'Marketing Materials'] },
    { value: 'industrial', label: 'Industrial Design', subcategories: ['Product Design', 'Manufacturing Process', 'Technical Drawings'] }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      handleInputChange('tags', [...formData.tags, newTag]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags.filter(tag => tag !== tagToRemove));
  };

  const handleAddCreator = () => {
    handleInputChange('creators', [...formData.creators, '']);
  };

  const handleUpdateCreator = (index: number, value: string) => {
    const updatedCreators = [...formData.creators];
    updatedCreators[index] = value;
    handleInputChange('creators', updatedCreators);
  };

  const handleRemoveCreator = (index: number) => {
    if (formData.creators.length > 1) {
      const updatedCreators = formData.creators.filter((_, i) => i !== index);
      handleInputChange('creators', updatedCreators);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    handleInputChange('files', [...formData.files, ...files]);
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "IP Registration Submitted",
      description: "Your intellectual property has been submitted for review. You'll receive confirmation within 24-48 hours.",
    });
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      category: '',
      subcategory: '',
      tags: [],
      ipType: '',
      creationDate: '',
      creators: [''],
      location: '',
      ownershipType: '',
      copyrightStatus: '',
      patentStatus: '',
      trademarkStatus: '',
      commercialUse: false,
      licensingTerms: '',
      estimatedValue: '',
      files: [],
      agreementAccepted: false
    });
    setCurrentStep(1);
    onClose();
  };

  const selectedCategory = ipCategories.find(cat => cat.value === formData.category);

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">IP Title *</Label>
              <Input
                id="title"
                required
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter a descriptive title for your IP"
              />
            </div>

            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                required
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Provide a detailed description of your intellectual property..."
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category *</Label>
                <Select required value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {ipCategories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="subcategory">Subcategory</Label>
                <Select 
                  value={formData.subcategory} 
                  onValueChange={(value) => handleInputChange('subcategory', value)}
                  disabled={!selectedCategory}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select subcategory" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedCategory?.subcategories.map(sub => (
                      <SelectItem key={sub} value={sub}>
                        {sub}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Tags</Label>
              <div className="flex gap-2 mb-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag..."
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                />
                <Button type="button" onClick={handleAddTag} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                    {tag}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => handleRemoveTag(tag)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="ipType">IP Type *</Label>
              <Select required value={formData.ipType} onValueChange={(value) => handleInputChange('ipType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select IP type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="copyright">Copyright</SelectItem>
                  <SelectItem value="patent">Patent</SelectItem>
                  <SelectItem value="trademark">Trademark</SelectItem>
                  <SelectItem value="trade-secret">Trade Secret</SelectItem>
                  <SelectItem value="design-right">Design Right</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="creationDate">Creation Date</Label>
              <Input
                id="creationDate"
                type="date"
                value={formData.creationDate}
                onChange={(e) => handleInputChange('creationDate', e.target.value)}
              />
            </div>

            <div>
              <Label>Creators/Inventors</Label>
              {formData.creators.map((creator, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <Input
                    value={creator}
                    onChange={(e) => handleUpdateCreator(index, e.target.value)}
                    placeholder="Creator name"
                  />
                  {formData.creators.length > 1 && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      onClick={() => handleRemoveCreator(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={handleAddCreator}>
                <Plus className="w-4 h-4 mr-2" />
                Add Creator
              </Button>
            </div>

            <div>
              <Label htmlFor="location">Location/Jurisdiction</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                placeholder="Country or region where IP was created"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="ownershipType">Ownership Type *</Label>
              <Select required value={formData.ownershipType} onValueChange={(value) => handleInputChange('ownershipType', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ownership type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sole">Sole Ownership</SelectItem>
                  <SelectItem value="joint">Joint Ownership</SelectItem>
                  <SelectItem value="corporate">Corporate Ownership</SelectItem>
                  <SelectItem value="licensed">Licensed from Third Party</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="copyrightStatus">Copyright Status</Label>
                <Select value={formData.copyrightStatus} onValueChange={(value) => handleInputChange('copyrightStatus', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="registered">Registered</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="unregistered">Unregistered</SelectItem>
                    <SelectItem value="na">N/A</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="patentStatus">Patent Status</Label>
                <Select value={formData.patentStatus} onValueChange={(value) => handleInputChange('patentStatus', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="granted">Granted</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="provisional">Provisional</SelectItem>
                    <SelectItem value="na">N/A</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="trademarkStatus">Trademark Status</Label>
                <Select value={formData.trademarkStatus} onValueChange={(value) => handleInputChange('trademarkStatus', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="registered">Registered</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="common-law">Common Law</SelectItem>
                    <SelectItem value="na">N/A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="commercialUse"
                checked={formData.commercialUse}
                onCheckedChange={(checked) => handleInputChange('commercialUse', checked)}
              />
              <Label htmlFor="commercialUse">Available for Commercial Licensing</Label>
            </div>

            <div>
              <Label htmlFor="licensingTerms">Licensing Terms</Label>
              <Textarea
                id="licensingTerms"
                value={formData.licensingTerms}
                onChange={(e) => handleInputChange('licensingTerms', e.target.value)}
                placeholder="Describe your preferred licensing terms and conditions..."
                rows={4}
              />
            </div>

            <div>
              <Label htmlFor="estimatedValue">Estimated Market Value</Label>
              <Select value={formData.estimatedValue} onValueChange={(value) => handleInputChange('estimatedValue', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select value range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-10k">Under $10,000</SelectItem>
                  <SelectItem value="10k-50k">$10,000 - $50,000</SelectItem>
                  <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                  <SelectItem value="100k-500k">$100,000 - $500,000</SelectItem>
                  <SelectItem value="500k-1m">$500,000 - $1,000,000</SelectItem>
                  <SelectItem value="over-1m">Over $1,000,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <div>
              <Label>Upload Supporting Files</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600 mb-2">
                  Drag and drop files here, or click to browse
                </p>
                <Input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <Button type="button" variant="outline">
                    Select Files
                  </Button>
                </Label>
              </div>
            </div>

            {formData.files.length > 0 && (
              <div className="space-y-2">
                <Label>Uploaded Files:</Label>
                {formData.files.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 border rounded">
                    <FileText className="w-4 h-4" />
                    <span className="flex-1 text-sm">{file.name}</span>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        const updatedFiles = formData.files.filter((_, i) => i !== index);
                        handleInputChange('files', updatedFiles);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            <div className="text-xs text-gray-500">
              <p>Supported file types: PDF, DOC, DOCX, JPG, PNG, MP4, MP3</p>
              <p>Maximum file size: 10MB per file</p>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Review Your Submission</CardTitle>
                <CardDescription>Please review all information before submitting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Title:</strong> {formData.title}
                  </div>
                  <div>
                    <strong>Category:</strong> {formData.category}
                  </div>
                  <div>
                    <strong>IP Type:</strong> {formData.ipType}
                  </div>
                  <div>
                    <strong>Ownership:</strong> {formData.ownershipType}
                  </div>
                  <div>
                    <strong>Commercial Use:</strong> {formData.commercialUse ? 'Yes' : 'No'}
                  </div>
                  <div>
                    <strong>Files:</strong> {formData.files.length} uploaded
                  </div>
                </div>

                {formData.tags.length > 0 && (
                  <div>
                    <strong>Tags:</strong>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {formData.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="agreement"
                checked={formData.agreementAccepted}
                onCheckedChange={(checked) => handleInputChange('agreementAccepted', checked)}
              />
              <Label htmlFor="agreement" className="text-sm">
                I agree to the terms and conditions and confirm that I have the right to submit this intellectual property
              </Label>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Add New IP Asset</DialogTitle>
        </DialogHeader>

        {/* Step Navigation */}
        <div className="flex justify-between items-center mb-6">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            
            return (
              <div key={step.id} className="flex flex-col items-center">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors
                  ${isActive ? 'bg-primary text-white' : 
                    isCompleted ? 'bg-green-500 text-white' : 
                    'bg-gray-200 text-gray-600'}
                `}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs text-center ${isActive ? 'font-medium' : 'text-gray-600'}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="min-h-[400px]">
          {renderStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={currentStep === 1 ? onClose : handlePrevious}
          >
            {currentStep === 1 ? 'Cancel' : 'Previous'}
          </Button>
          
          <div className="flex-1" />
          
          {currentStep < steps.length ? (
            <Button onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button 
              onClick={handleSubmit}
              disabled={!formData.agreementAccepted}
              className="bg-green-600 hover:bg-green-700"
            >
              Submit IP Registration
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};