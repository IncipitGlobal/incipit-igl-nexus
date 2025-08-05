
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building, Briefcase, Edit } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ProfileCompanyInfo: React.FC = () => {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "Acme Innovations, Inc.",
    sector: "Technology & Design",
    hqLocation: "New York, NY",
    registrationNumber: "US-123456789",
    contactEmail: "contact@acmeinnovations.com",
    contactPhone: "+1 (555) 123-4567",
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save company info (would connect to API in production)
    toast({
      title: "Company information updated",
      description: "Your company information has been updated successfully.",
    });
    
    setIsEditing(false);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Building className="size-5 text-purple-600" />
          Company Information
        </h2>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-1"
        >
          <Edit className="size-4" />
          {isEditing ? "Cancel" : "Edit Information"}
        </Button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input 
                id="companyName" 
                name="companyName"
                value={formData.companyName} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="sector">Industry Sector</Label>
              <Input 
                id="sector" 
                name="sector"
                value={formData.sector} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="hqLocation">Headquarters Location</Label>
              <Input 
                id="hqLocation" 
                name="hqLocation"
                value={formData.hqLocation} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="registrationNumber">Registration Number</Label>
              <Input 
                id="registrationNumber" 
                name="registrationNumber"
                value={formData.registrationNumber} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input 
                id="contactEmail" 
                name="contactEmail"
                value={formData.contactEmail} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input 
                id="contactPhone" 
                name="contactPhone"
                value={formData.contactPhone} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
          </div>
        </div>
        
        {isEditing && (
          <div className="pt-4">
            <Button type="submit" className="w-full sm:w-auto">
              Save Changes
            </Button>
          </div>
        )}
      </form>
      
      <div className="mt-8">
        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
          <Briefcase className="size-4 text-purple-600" />
          Team Members
        </h3>
        
        <div className="rounded-lg border bg-card overflow-hidden">
          <div className="p-4 flex justify-between items-center bg-gray-50">
            <p className="text-sm font-medium">You have 3 team members registered</p>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => {
                toast({
                  title: "Manage Team",
                  description: "Team management functionality will be implemented soon. This will allow you to invite, edit roles, and manage team members.",
                });
              }}
            >
              Manage Team
            </Button>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {[
                { name: "Alex Johnson", role: "Account Administrator", email: "alex@acmeinnovations.com" },
                { name: "Sarah Lee", role: "IP Manager", email: "sarah@acmeinnovations.com" },
                { name: "Miguel Fernandez", role: "Designer", email: "miguel@acmeinnovations.com" }
              ].map((member, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md border">
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </div>
                  <div className="text-sm text-gray-500">{member.email}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCompanyInfo;
