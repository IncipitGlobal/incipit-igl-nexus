
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  User,
  Upload,
  List,
  Search,
  Info,
  Image as ImageIcon,
  ArrowLeft,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { UserContext } from "@/contexts/UserContext";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Form schema
const formSchema = z.object({
  ipType: z.string({
    required_error: "Please select an IP type",
  }),
  name: z.string().min(2, {
    message: "IP name must be at least 2 characters.",
  }),
  owner: z.string().min(2, {
    message: "Owner name must be at least 2 characters.",
  }),
  registrationNumber: z.string().optional(),
  trademarkClasses: z.array(z.string()).optional(),
  searchCategories: z.array(z.string()).optional(),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }).max(500, {
    message: "Description must not exceed 500 characters.",
  }),
  documents: z.array(z.any()).optional(),
  image: z.any().optional(),
});

// Trademark classes
const trademarkClasses = [
  { value: "class1", label: "Class 1 - Chemicals" },
  { value: "class2", label: "Class 2 - Paints" },
  { value: "class3", label: "Class 3 - Cosmetics" },
  { value: "class4", label: "Class 4 - Lubricants" },
  { value: "class5", label: "Class 5 - Pharmaceuticals" },
  { value: "class6", label: "Class 6 - Metals" },
  { value: "class7", label: "Class 7 - Machinery" },
  { value: "class8", label: "Class 8 - Hand tools" },
  { value: "class9", label: "Class 9 - Electrical and scientific apparatus" },
  { value: "class10", label: "Class 10 - Medical apparatus" },
];

// Search categories
const searchCategories = [
  { value: "software", label: "Software" },
  { value: "hardware", label: "Hardware" },
  { value: "design", label: "Design" },
  { value: "marketing", label: "Marketing" },
  { value: "branding", label: "Branding" },
  { value: "content", label: "Content" },
  { value: "technology", label: "Technology" },
  { value: "business", label: "Business" },
  { value: "entertainment", label: "Entertainment" },
  { value: "education", label: "Education" },
];

const CreateIP = () => {
  const [activeTab, setActiveTab] = useState("business");
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [documentFiles, setDocumentFiles] = useState<File[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, updateIglBalance } = useContext(UserContext);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ipType: activeTab,
      name: "",
      owner: "",
      registrationNumber: "",
      trademarkClasses: [],
      searchCategories: [],
      description: "",
      documents: [],
      image: null,
    },
  });

  // Update ipType when tab changes
  React.useEffect(() => {
    form.setValue("ipType", activeTab);
  }, [activeTab, form]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
        form.setValue("image", file);
      };
      
      reader.readAsDataURL(file);
    }
  };

  const handleDocumentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const newFiles = Array.from(event.target.files);
      setDocumentFiles(prev => [...prev, ...newFiles]);
      form.setValue("documents", [...documentFiles, ...newFiles]);
    }
  };

  const removeDocument = (indexToRemove: number) => {
    setDocumentFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    form.setValue("documents", documentFiles.filter((_, index) => index !== indexToRemove));
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // Open confirmation modal instead of submitting directly
    setConfirmationOpen(true);
  };

  const handleConfirmSubmission = () => {
    setConfirmationOpen(false);
    
    // Deduct IGL balance
    if (updateIglBalance) {
      updateIglBalance(-50);
    }
    
    // Show success message
    toast({
      title: "IP claim submitted",
      description: "Review process may take up to 3 working days.",
    });
    
    // Navigate back to IP management
    navigate("/dashboard/ip-management");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate("/dashboard/ip-management")}
          className="rounded-full"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">Create New IP</h1>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="business">Business IP</TabsTrigger>
          <TabsTrigger value="creative">Creative Asset IP</TabsTrigger>
        </TabsList>
        
        <TabsContent value="business" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Register a Business Intellectual Property</CardTitle>
              <CardDescription>
                Protect your business assets, trademarks, patents, and other intellectual property.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <IPForm 
                form={form} 
                onSubmit={onSubmit} 
                handleImageChange={handleImageChange}
                imagePreview={imagePreview}
                handleDocumentChange={handleDocumentChange}
                documentFiles={documentFiles}
                removeDocument={removeDocument}
              />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="creative" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Register a Creative Asset</CardTitle>
              <CardDescription>
                Protect your designs, artwork, music, videos, and other creative works.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <IPForm 
                form={form} 
                onSubmit={onSubmit}
                handleImageChange={handleImageChange}
                imagePreview={imagePreview}
                handleDocumentChange={handleDocumentChange}
                documentFiles={documentFiles}
                removeDocument={removeDocument}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Confirmation Dialog */}
      <Dialog open={confirmationOpen} onOpenChange={setConfirmationOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm IP Claim Submission</DialogTitle>
            <DialogDescription>
              Claiming this IP costs 50 IGL. This amount will be deducted from your account balance upon confirmation.
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Current IGL Balance:</span>
              <span className="font-bold">{user?.iglBalance || 0} IGL</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Cost:</span>
              <span className="font-bold text-red-600">- 50 IGL</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t">
              <span className="font-medium">New Balance:</span>
              <span className="font-bold">{(user?.iglBalance || 0) - 50} IGL</span>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmationOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleConfirmSubmission}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
            >
              Confirm & Submit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

interface IPFormProps {
  form: any;
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  handleImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  imagePreview: string | null;
  handleDocumentChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  documentFiles: File[];
  removeDocument: (index: number) => void;
}

const IPForm = ({ 
  form, 
  onSubmit, 
  handleImageChange, 
  imagePreview,
  handleDocumentChange,
  documentFiles,
  removeDocument
}: IPFormProps) => {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* IP Name */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  IP Name*
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-gray-400" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Name registered with a national IP registry office or a custom name of your choice.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter IP name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* IP Owner */}
          <FormField
            control={form.control}
            name="owner"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  IP Owner*
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-gray-400" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Use name as registered with an official IP or trademark authority, or a name of choice.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter IP owner" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Trademark Registration Number */}
          <FormField
            control={form.control}
            name="registrationNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Trademark Registration Number
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-gray-400" />
                      </TooltipTrigger>
                      <TooltipContent>
                        Used for AI-powered scan across WIPO, USPTO, EUIPO for authenticity check.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Enter registration number (optional)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Trademark Classes */}
          <FormField
            control={form.control}
            name="trademarkClasses"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <List className="h-4 w-4" />
                  Trademark Classes
                </FormLabel>
                <Select
                  onValueChange={(value) => {
                    const currentValues = field.value || [];
                    if (currentValues.includes(value)) {
                      field.onChange(currentValues.filter(item => item !== value));
                    } else {
                      field.onChange([...currentValues, value]);
                    }
                  }}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select trademark classes" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {trademarkClasses.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(field.value || []).map((value) => {
                    const classInfo = trademarkClasses.find(c => c.value === value);
                    return (
                      <Badge 
                        key={value} 
                        variant="secondary"
                        className="px-3 py-1 bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400"
                      >
                        {classInfo?.label || value}
                        <button 
                          type="button" 
                          className="ml-2 text-indigo-700 dark:text-indigo-400"
                          onClick={() => {
                            field.onChange(field.value?.filter(item => item !== value));
                          }}
                        >
                          ×
                        </button>
                      </Badge>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Search Categories */}
          <FormField
            control={form.control}
            name="searchCategories"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Search Categories
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info className="h-4 w-4 text-gray-400" />
                      </TooltipTrigger>
                      <TooltipContent>
                        AI-driven analysis will help categorize your IP.
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </FormLabel>
                <Select
                  onValueChange={(value) => {
                    const currentValues = field.value || [];
                    if (currentValues.includes(value)) {
                      field.onChange(currentValues.filter(item => item !== value));
                    } else {
                      field.onChange([...currentValues, value]);
                    }
                  }}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select search categories" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {searchCategories.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(field.value || []).map((value) => {
                    const categoryInfo = searchCategories.find(c => c.value === value);
                    return (
                      <Badge 
                        key={value} 
                        variant="secondary"
                        className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      >
                        {categoryInfo?.label || value}
                        <button 
                          type="button" 
                          className="ml-2 text-green-700 dark:text-green-400"
                          onClick={() => {
                            field.onChange(field.value?.filter(item => item !== value));
                          }}
                        >
                          ×
                        </button>
                      </Badge>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Brief Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="col-span-1 md:col-span-2">
                <FormLabel>Brief Description</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Provide a brief description of your intellectual property" 
                    className="h-24 resize-none"
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Upload Supporting Documents */}
          <FormItem className="col-span-1 md:col-span-2">
            <FormLabel className="flex items-center gap-2">
              <Upload className="h-4 w-4" />
              Upload Supporting Documents
            </FormLabel>
            <div className="border-2 border-dashed rounded-md p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
              <Input
                type="file"
                multiple
                className="hidden"
                id="document-upload"
                onChange={handleDocumentChange}
              />
              <label htmlFor="document-upload" className="cursor-pointer">
                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                <p className="text-sm mb-1">Drag and drop files here or click to browse</p>
                <p className="text-xs text-gray-500">Support documents to verify your IP claim</p>
              </label>
            </div>
            
            {documentFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-medium">Uploaded Documents:</p>
                {documentFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 p-2 rounded">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <FileText className="h-4 w-4 text-gray-500 flex-shrink-0" />
                      <span className="text-sm truncate">{file.name}</span>
                    </div>
                    <Button 
                      type="button" 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => removeDocument(index)}
                      className="text-red-600 h-8 w-8 p-0"
                    >
                      ×
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </FormItem>

          {/* Upload IP Image */}
          <FormItem className="col-span-1 md:col-span-2">
            <FormLabel className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4" />
              Upload IP Image / Visual Representation
            </FormLabel>
            <div className="border-2 border-dashed rounded-md p-6 text-center hover:border-gray-400 transition-colors cursor-pointer">
              <Input
                type="file"
                accept=".jpg,.jpeg,.png,.svg"
                className="hidden"
                id="image-upload"
                onChange={handleImageChange}
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="max-h-40 mx-auto object-contain" 
                  />
                ) : (
                  <>
                    <ImageIcon className="h-10 w-10 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm mb-1">Drag and drop an image here or click to browse</p>
                    <p className="text-xs text-gray-500">JPG, PNG, or SVG format</p>
                  </>
                )}
              </label>
            </div>
          </FormItem>
        </div>

        <div className="flex justify-end gap-3">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => history.back()}
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
          >
            Claim IP
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CreateIP;
