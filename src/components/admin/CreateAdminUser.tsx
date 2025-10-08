import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, UserPlus } from 'lucide-react';
import { useLocalAuth } from '@/contexts/LocalAuthContext';
import { toast } from '@/hooks/use-toast';

const CreateAdminUser: React.FC = () => {
  const { signUp } = useLocalAuth();
  const [formData, setFormData] = useState({
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@platform.com',
    password: 'admin123'
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await signUp(formData.email, formData.password, {
        first_name: formData.firstName,
        last_name: formData.lastName,
        user_role: 'professional' // We'll manually update this to admin in localStorage
      });

      if (error) {
        throw error;
      }

      // Update the profile to admin role in localStorage
      const profileData = {
        id: 'admin_' + Math.random().toString(36).substring(2, 15),
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        user_role: 'admin',
        website: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      localStorage.setItem('local_auth_profile', JSON.stringify(profileData));

      toast({
        title: "Admin User Created!",
        description: `Admin user created successfully. You can now access the admin panel at /admin`,
      });

      // Reload the page to update the auth context
      window.location.reload();

    } catch (error: any) {
      toast({
        title: "Error Creating Admin",
        description: error.message || "Failed to create admin user",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <CardTitle>Create Admin User</CardTitle>
        <CardDescription>
          Create an administrator account for platform management
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleCreateAdmin} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              minLength={6}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <UserPlus className="w-4 h-4 mr-2" />
            )}
            Create Admin Account
          </Button>

          <div className="text-xs text-muted-foreground text-center mt-4">
            <p>This will create an admin user that can access the admin panel at <strong>/admin</strong></p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreateAdminUser;