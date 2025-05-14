
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Gift, Check } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (activeTab === "signup") {
      // Mock signup functionality
      toast({
        title: "Account created!",
        description: "You've received 1000 IGL credits in your wallet.",
        action: (
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full text-green-800">
            <Check size={16} />
            <span>1000 IGL Added</span>
          </div>
        ),
      });
    } else {
      // Mock login functionality
      toast({
        title: "Welcome back!",
        description: "You've successfully signed in to your account.",
      });
    }
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold gradient-text">
            {activeTab === "login" ? "Sign In" : "Create Account"}
          </DialogTitle>
          <DialogDescription>
            {activeTab === "login" 
              ? "Sign in to access your IGL wallet and portfolio." 
              : "Join Incipit Global and get 1000 IGL credits to start."}
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue={activeTab} className="w-full" onValueChange={(value) => setActiveTab(value as "login" | "signup")}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="login">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com" 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required 
                />
              </div>
              <div className="flex justify-between text-sm">
                <a href="#" className="text-igl-purple hover:underline">Forgot password?</a>
              </div>
              <Button type="submit" className="w-full bg-gradient-to-r from-igl-purple to-igl-blue">Sign In</Button>
            </form>
          </TabsContent>
          
          <TabsContent value="signup">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe" 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="signup-email">Email</Label>
                <Input 
                  id="signup-email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com" 
                  required 
                />
              </div>
              <div>
                <Label htmlFor="signup-password">Password</Label>
                <Input 
                  id="signup-password" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required 
                />
              </div>
              
              <div className="p-3 bg-gray-50 border border-gray-100 rounded-lg">
                <div className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-igl-purple" />
                  <span className="font-medium text-gray-800">Sign up bonus:</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Receive 1000 IGL credits instantly when you create your account
                </p>
              </div>
              
              <Button type="submit" className="w-full bg-gradient-to-r from-igl-purple to-igl-blue">
                Create Account
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
