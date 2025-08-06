import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Send, 
  User, 
  Building, 
  Mail, 
  Phone, 
  MessageSquare,
  Calendar,
  Clock,
  Star,
  Award
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactIPOwnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  ipAsset: {
    id: string;
    title: string;
    owner: {
      name: string;
      company?: string;
      avatar?: string;
      rating: number;
      responseTime: string;
      verificationType: "individual" | "business" | "verified";
    };
  };
}

const ContactIPOwnerModal: React.FC<ContactIPOwnerModalProps> = ({
  isOpen,
  onClose,
  ipAsset
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
    inquiryType: "licensing",
    contactMethod: "platform",
    urgency: "normal"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSendMessage = async () => {
    if (!formData.subject.trim() || !formData.message.trim()) {
      toast({
        title: "Incomplete Form",
        description: "Please fill in both subject and message fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Message Sent Successfully",
      description: `Your ${formData.inquiryType} inquiry has been sent to ${ipAsset.owner.name}. They typically respond within ${ipAsset.owner.responseTime}.`,
    });
    
    setIsSubmitting(false);
    onClose();
    
    // Reset form
    setFormData({
      subject: "",
      message: "",
      inquiryType: "licensing",
      contactMethod: "platform",
      urgency: "normal"
    });
  };

  const getVerificationBadge = () => {
    switch (ipAsset.owner.verificationType) {
      case "verified":
        return <Badge variant="default" className="bg-blue-100 text-blue-800"><Award className="w-3 h-3 mr-1" />Verified Creator</Badge>;
      case "business":
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800"><Building className="w-3 h-3 mr-1" />Business Account</Badge>;
      default:
        return <Badge variant="outline"><User className="w-3 h-3 mr-1" />Individual</Badge>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Contact IP Owner
          </DialogTitle>
          <DialogDescription>
            Send a message to the owner of "{ipAsset.title}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Owner Profile Section */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="flex items-start gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={ipAsset.owner.avatar} alt={ipAsset.owner.name} />
                <AvatarFallback>{ipAsset.owner.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 space-y-2">
                <div>
                  <h3 className="font-semibold text-lg">{ipAsset.owner.name}</h3>
                  {ipAsset.owner.company && (
                    <p className="text-muted-foreground">{ipAsset.owner.company}</p>
                  )}
                </div>
                
                <div className="flex items-center gap-4">
                  {getVerificationBadge()}
                  
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{ipAsset.owner.rating}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Responds in {ipAsset.owner.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="inquiryType">Inquiry Type</Label>
              <Select value={formData.inquiryType} onValueChange={(value) => handleInputChange("inquiryType", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licensing">Licensing Inquiry</SelectItem>
                  <SelectItem value="collaboration">Collaboration Proposal</SelectItem>
                  <SelectItem value="purchase">Purchase Request</SelectItem>
                  <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                  <SelectItem value="technical">Technical Question</SelectItem>
                  <SelectItem value="general">General Inquiry</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="urgency">Priority Level</Label>
              <Select value={formData.urgency} onValueChange={(value) => handleInputChange("urgency", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low Priority</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Enter the subject of your inquiry"
              value={formData.subject}
              onChange={(e) => handleInputChange("subject", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Describe your inquiry in detail..."
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              rows={6}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactMethod">Preferred Communication</Label>
            <Select value={formData.contactMethod} onValueChange={(value) => handleInputChange("contactMethod", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="platform">Through Platform Messages</SelectItem>
                <SelectItem value="email">Direct Email</SelectItem>
                <SelectItem value="schedule">Schedule a Call</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Contact Guidelines */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Communication Guidelines</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Be specific about your licensing needs or collaboration ideas</li>
              <li>• Include project timeline and budget range if applicable</li>
              <li>• Respect intellectual property rights and usage terms</li>
              <li>• Professional communication ensures faster responses</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            
            <Button 
              onClick={handleSendMessage}
              disabled={isSubmitting}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactIPOwnerModal;