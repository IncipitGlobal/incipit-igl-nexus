import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Users, Plus, Edit, Trash2, Mail, Shield } from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "pending" | "inactive";
  joinedDate: string;
}

interface ManageTeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ManageTeamModal: React.FC<ManageTeamModalProps> = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [editingMember, setEditingMember] = useState<string | null>(null);
  const [inviteForm, setInviteForm] = useState({
    email: "",
    role: "",
  });

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { 
      id: "1", 
      name: "Alex Johnson", 
      email: "alex@acmeinnovations.com", 
      role: "Account Administrator", 
      status: "active",
      joinedDate: "2024-01-15"
    },
    { 
      id: "2", 
      name: "Sarah Lee", 
      email: "sarah@acmeinnovations.com", 
      role: "IP Manager", 
      status: "active",
      joinedDate: "2024-02-10"
    },
    { 
      id: "3", 
      name: "Miguel Fernandez", 
      email: "miguel@acmeinnovations.com", 
      role: "Designer", 
      status: "active",
      joinedDate: "2024-03-05"
    },
  ]);

  const roles = [
    "Account Administrator",
    "IP Manager", 
    "Designer",
    "Developer",
    "Legal Counsel",
    "Viewer"
  ];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inviteForm.email || !inviteForm.role) {
      toast({
        title: "Missing Information",
        description: "Please provide both email and role.",
        variant: "destructive",
      });
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: inviteForm.email.split('@')[0],
      email: inviteForm.email,
      role: inviteForm.role,
      status: "pending",
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setTeamMembers(prev => [...prev, newMember]);
    setInviteForm({ email: "", role: "" });
    setShowInviteForm(false);

    toast({
      title: "Invitation Sent",
      description: `Team invitation has been sent to ${inviteForm.email}`,
    });
  };

  const handleRemoveMember = (memberId: string) => {
    setTeamMembers(prev => prev.filter(member => member.id !== memberId));
    toast({
      title: "Member Removed",
      description: "Team member has been removed successfully.",
    });
  };

  const handleUpdateRole = (memberId: string, newRole: string) => {
    setTeamMembers(prev => 
      prev.map(member => 
        member.id === memberId ? { ...member, role: newRole } : member
      )
    );
    setEditingMember(null);
    toast({
      title: "Role Updated",
      description: "Team member role has been updated successfully.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "inactive": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="size-5 text-purple-600" />
            Manage Team Members
          </DialogTitle>
          <DialogDescription>
            Invite new team members and manage existing member roles and permissions.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Team Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{teamMembers.length}</div>
              <div className="text-sm text-blue-600">Total Members</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {teamMembers.filter(m => m.status === "active").length}
              </div>
              <div className="text-sm text-green-600">Active</div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {teamMembers.filter(m => m.status === "pending").length}
              </div>
              <div className="text-sm text-yellow-600">Pending</div>
            </div>
          </div>

          {/* Invite Button */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">Team Members</h3>
            <Button 
              onClick={() => setShowInviteForm(!showInviteForm)}
              className="flex items-center gap-2"
            >
              <Plus className="size-4" />
              Invite Member
            </Button>
          </div>

          {/* Invite Form */}
          {showInviteForm && (
            <div className="p-4 border rounded-lg bg-gray-50">
              <form onSubmit={handleInvite} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={inviteForm.email}
                      onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="member@company.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select value={inviteForm.role} onValueChange={(value) => setInviteForm(prev => ({ ...prev, role: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {roles.map((role) => (
                          <SelectItem key={role} value={role}>{role}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Send Invitation</Button>
                  <Button type="button" variant="outline" onClick={() => setShowInviteForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Team Members List */}
          <div className="space-y-3">
            {teamMembers.map((member) => (
              <div key={member.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                      <span className="text-purple-600 font-medium">
                        {member.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium">{member.name}</div>
                      <div className="text-sm text-gray-500 flex items-center gap-2">
                        <Mail className="size-3" />
                        {member.email}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Badge className={getStatusColor(member.status)}>
                      {member.status}
                    </Badge>
                    
                    {editingMember === member.id ? (
                      <div className="flex items-center gap-2">
                        <Select 
                          defaultValue={member.role}
                          onValueChange={(value) => handleUpdateRole(member.id, value)}
                        >
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {roles.map((role) => (
                              <SelectItem key={role} value={role}>{role}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setEditingMember(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Shield className="size-3" />
                          {member.role}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingMember(member.id)}
                        >
                          <Edit className="size-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveMember(member.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ManageTeamModal;