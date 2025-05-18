
import React, { useState } from "react";
import { FileText, Calendar, Upload, FileUp, Plus, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const ProfileProposeTender: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    tags: [""],
    budget: "",
    deadline: "",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleTagChange = (index: number, value: string) => {
    const updatedTags = [...formData.tags];
    updatedTags[index] = value;
    setFormData({
      ...formData,
      tags: updatedTags,
    });
  };
  
  const addTag = () => {
    setFormData({
      ...formData,
      tags: [...formData.tags, ""],
    });
  };
  
  const removeTag = (index: number) => {
    const updatedTags = [...formData.tags];
    updatedTags.splice(index, 1);
    setFormData({
      ...formData,
      tags: updatedTags,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Filter out empty tags
    const validTags = formData.tags.filter(tag => tag.trim() !== "");
    
    // In a real app, this would submit the tender proposal to the backend
    toast({
      title: "Tender proposal submitted",
      description: "Your tender proposal has been successfully submitted.",
    });
    
    // Reset form
    setFormData({
      title: "",
      category: "",
      description: "",
      tags: [""],
      budget: "",
      deadline: "",
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FileText className="size-5 text-purple-600" />
          Propose a Tender
        </h2>
      </div>
      
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800">
        <p className="text-sm">
          Submit your tender proposal for co-branding or licensing opportunities. 
          Detailed proposals have a higher chance of being accepted by potential partners.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Tender Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="A descriptive title for your tender"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleSelectChange("category", value)}
              required
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                <SelectItem value="home">Home & Garden</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="entertainment">Entertainment</SelectItem>
                <SelectItem value="food">Food & Beverage</SelectItem>
                <SelectItem value="beauty">Beauty & Personal Care</SelectItem>
                <SelectItem value="sports">Sports & Fitness</SelectItem>
                <SelectItem value="toys">Toys & Games</SelectItem>
                <SelectItem value="automotive">Automotive</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <Label htmlFor="description">Description</Label>
            <div className="text-xs text-gray-500">Min. 100 characters</div>
          </div>
          <Textarea
            id="description"
            name="description"
            placeholder="Describe your tender proposal, including goals, requirements, and expected outcomes..."
            rows={6}
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-4">
          <Label>Tags</Label>
          {formData.tags.map((tag, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                placeholder="Add a relevant tag"
                value={tag}
                onChange={(e) => handleTagChange(index, e.target.value)}
              />
              {formData.tags.length > 1 && (
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeTag(index)} 
                  className="h-8 w-8 text-red-500"
                >
                  <Trash className="size-4" />
                </Button>
              )}
            </div>
          ))}
          
          {formData.tags.length < 5 && (
            <Button 
              type="button" 
              variant="outline" 
              size="sm" 
              onClick={addTag} 
              className="mt-2"
            >
              <Plus className="size-4 mr-1" /> Add Another Tag
            </Button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="budget">Budget Range (USD)</Label>
            <Input
              id="budget"
              name="budget"
              placeholder="e.g., 5,000 - 10,000"
              value={formData.budget}
              onChange={handleChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="deadline" className="flex items-center gap-1">
              <Calendar className="size-4" /> Deadline
            </Label>
            <Input
              id="deadline"
              name="deadline"
              type="date"
              value={formData.deadline}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div>
          <Label className="flex items-center gap-1">
            <Upload className="size-4" /> Attachments
          </Label>
          <div className="mt-2">
            <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
              <Button type="button" variant="outline" className="flex items-center gap-1">
                <FileUp className="size-4" />
                Upload Documents
              </Button>
              <p className="mt-2 text-sm text-gray-500">
                Upload supporting documents, mockups, or reference materials
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Maximum 10 files (20MB each). Supported formats: PDF, DOC, PPT, JPG, PNG
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit">Submit Tender Proposal</Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileProposeTender;
