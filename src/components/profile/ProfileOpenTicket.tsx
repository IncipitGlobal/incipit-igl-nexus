
import React, { useState } from "react";
import { Ticket, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const ProfileOpenTicket: React.FC = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    subject: "",
    ticketType: "",
    priority: "medium",
    description: "",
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
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would submit the ticket to the backend
    toast({
      title: "Ticket submitted successfully",
      description: "We'll get back to you as soon as possible.",
    });
    
    // Reset form
    setFormData({
      subject: "",
      ticketType: "",
      priority: "medium",
      description: "",
    });
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Ticket className="size-5 text-purple-600" />
          Open a Support Ticket
        </h2>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-800">
        <p className="text-sm">
          Create a support ticket and our team will assist you as soon as possible. 
          For urgent matters, please include all relevant details to expedite resolution.
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              placeholder="Brief summary of your issue"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="ticketType">Ticket Type</Label>
            <Select
              value={formData.ticketType}
              onValueChange={(value) => handleSelectChange("ticketType", value)}
              required
            >
              <SelectTrigger id="ticketType">
                <SelectValue placeholder="Select ticket type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technical">Technical Support</SelectItem>
                <SelectItem value="billing">Billing & Payments</SelectItem>
                <SelectItem value="account">Account Management</SelectItem>
                <SelectItem value="legal">Legal & Compliance</SelectItem>
                <SelectItem value="feature">Feature Request</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <Label htmlFor="description">Description</Label>
            <div className="text-xs text-gray-500">Please be as detailed as possible</div>
          </div>
          <Textarea
            id="description"
            name="description"
            placeholder="Please describe your issue or request in detail..."
            rows={8}
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <Select
            value={formData.priority}
            onValueChange={(value) => handleSelectChange("priority", value)}
          >
            <SelectTrigger id="priority">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low - Not urgent</SelectItem>
              <SelectItem value="medium">Medium - Normal priority</SelectItem>
              <SelectItem value="high">High - Urgent issue</SelectItem>
              <SelectItem value="critical">Critical - System failure</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Label htmlFor="attachments">Attachments (Optional)</Label>
          <div className="mt-2">
            <div className="border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
              <Button type="button" variant="outline">
                Select Files
              </Button>
              <p className="mt-2 text-sm text-gray-500">
                Drag and drop files here, or click to select files
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Maximum 5 files (10MB each). Supported formats: PDF, JPG, PNG
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit" className="flex items-center gap-1">
            <Send className="size-4" />
            Submit Ticket
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileOpenTicket;
