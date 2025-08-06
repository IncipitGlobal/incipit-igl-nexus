
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit, User, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/contexts/UserContext";
import ChangePasswordModal from "./ChangePasswordModal";
import UpdatePictureModal from "./UpdatePictureModal";

interface ProfilePersonalInfoProps {
  user: any | null;
}

const ProfilePersonalInfo: React.FC<ProfilePersonalInfoProps> = ({ user }) => {
  const { toast } = useToast();
  const { setUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isPictureModalOpen, setIsPictureModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    location: "San Francisco, CA", // Sample data
    role: "IP Manager", // Sample data
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update user info
    if (user) {
      const updatedUser = {
        ...user,
        name: formData.name,
        email: formData.email,
      };
      
      setUser(updatedUser);
      
      toast({
        title: "Profile updated",
        description: "Your personal information has been updated successfully.",
      });
      
      setIsEditing(false);
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <User className="size-5 text-purple-600" />
          Personal Information
        </h2>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-1"
        >
          <Edit className="size-4" />
          {isEditing ? "Cancel" : "Edit Profile"}
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                name="name"
                value={formData.name} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input 
                id="location" 
                name="location"
                value={formData.location} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="role">Professional Role</Label>
              <Input 
                id="role" 
                name="role"
                value={formData.role} 
                onChange={handleChange} 
                disabled={!isEditing} 
              />
            </div>
            
            {isEditing && (
              <div className="pt-4">
                <Button type="submit" className="w-full sm:w-auto">
                  Save Changes
                </Button>
              </div>
            )}
          </form>
        </div>
        
        <div className="space-y-4">
            <div className="mb-6">
            <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
              <Settings className="size-4 text-purple-600" />
              Password Management
            </h3>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => setIsPasswordModalOpen(true)}
            >
              Change Password
            </Button>
          </div>
          
          <div>
            <h3 className="text-lg font-medium mb-4">Profile Picture</h3>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 rounded-full overflow-hidden bg-gray-200">
                {user?.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-purple-100 text-purple-600 text-4xl">
                    {user?.name.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => setIsPictureModalOpen(true)}
                >
                  Update Picture
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => {
                    if (user && setUser) {
                      const updatedUser = { ...user, avatar: undefined };
                      setUser(updatedUser);
                      toast({
                        title: "Picture Removed",
                        description: "Your profile picture has been removed.",
                      });
                    }
                  }}
                >
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChangePasswordModal 
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
      />
      
      <UpdatePictureModal 
        isOpen={isPictureModalOpen}
        onClose={() => setIsPictureModalOpen(false)}
        currentAvatar={user?.avatar}
        userName={user?.name || "User"}
        onUpdate={(newAvatarUrl) => {
          if (user && setUser) {
            const updatedUser = { ...user, avatar: newAvatarUrl };
            setUser(updatedUser);
          }
        }}
      />
    </div>
  );
};

export default ProfilePersonalInfo;
