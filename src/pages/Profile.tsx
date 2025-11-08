
import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { useUser } from "@/contexts/UserContext";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Settings, 
  Building, 
  Briefcase, 
  Wallet,
  History,
  Search,
  FileText,
  Bookmark,
  FilePlus,
  Ticket, 
  Edit,
  Coins
} from "lucide-react";
import ProfilePersonalInfo from "@/components/profile/ProfilePersonalInfo";
import ProfileCompanyInfo from "@/components/profile/ProfileCompanyInfo";
import ProfileWallet from "@/components/profile/ProfileWallet";
import ProfileBookmarks from "@/components/profile/ProfileBookmarks";
import ProfileIPSearchHistory from "@/components/profile/ProfileIPSearchHistory";
import ProfileOpenTicket from "@/components/profile/ProfileOpenTicket";
import ProfileProposeTender from "@/components/profile/ProfileProposeTender";
import IPComparisonTray from "@/components/profile/IPComparisonTray";
import RequestBRMMintModal from "@/components/profile/RequestBRMMintModal";
import ProfileCompletionProgress from "@/components/profile/ProfileCompletionProgress";

const Profile = () => {
  const { user } = useUser();
  const [selectedIPs, setSelectedIPs] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("personal");
  const [showBRMMintModal, setShowBRMMintModal] = useState(false);

  const handleAddToComparison = (ip: any) => {
    if (selectedIPs.length < 3 && !selectedIPs.some(item => item.id === ip.id)) {
      setSelectedIPs([...selectedIPs, ip]);
    }
  };

  const handleRemoveFromComparison = (ipId: string) => {
    setSelectedIPs(selectedIPs.filter(ip => ip.id !== ipId));
  };

  const clearComparisonTray = () => {
    setSelectedIPs([]);
  };

  return (
    <div className="container py-8 space-y-6">
      <ProfileCompletionProgress />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h1 className="text-3xl font-semibold text-gray-900">My Profile</h1>
        <Button 
          onClick={() => setShowBRMMintModal(true)}
          className="bg-purple-600 hover:bg-purple-700 mt-3 md:mt-0"
        >
          <Coins className="h-4 w-4 mr-2" />
          Request BRM Mint
        </Button>
        {user && (
          <div className="flex items-center space-x-3 mt-3 md:mt-0">
            <div className="text-right">
              <p className="text-lg font-medium">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>
            <div className="relative h-12 w-12 rounded-full overflow-hidden bg-gray-200">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center bg-purple-100 text-purple-600">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <Card className="bg-white shadow-sm border rounded-lg">
        <Tabs 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="w-full"
        >
          <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 w-full bg-gray-100 rounded-t-lg border-b border-gray-200">
            <TabsTrigger 
              value="personal" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <User className="size-4" />
              <span className="hidden sm:inline">Personal Info</span>
            </TabsTrigger>
            <TabsTrigger 
              value="company" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <Building className="size-4" />
              <span className="hidden sm:inline">Company Info</span>
            </TabsTrigger>
            <TabsTrigger 
              value="wallet" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <Wallet className="size-4" />
              <span className="hidden sm:inline">My Wallet</span>
            </TabsTrigger>
            <TabsTrigger 
              value="bookmarks" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <Bookmark className="size-4" />
              <span className="hidden sm:inline">My Bookmarks</span>
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <History className="size-4" />
              <span className="hidden sm:inline">IP Search History</span>
            </TabsTrigger>
            <TabsTrigger 
              value="tickets" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <Ticket className="size-4" />
              <span className="hidden sm:inline">Open a Ticket</span>
            </TabsTrigger>
            <TabsTrigger 
              value="tenders" 
              className="flex items-center gap-2 py-3 data-[state=active]:bg-white data-[state=active]:shadow-none"
            >
              <FilePlus className="size-4" />
              <span className="hidden sm:inline">Propose a Tender</span>
            </TabsTrigger>
          </TabsList>
          
          <div className="p-6">
            <TabsContent value="personal" className="mt-0">
              <ProfilePersonalInfo user={user} />
            </TabsContent>
            
            <TabsContent value="company" className="mt-0">
              <ProfileCompanyInfo />
            </TabsContent>
            
            <TabsContent value="wallet" className="mt-0">
              <ProfileWallet />
            </TabsContent>
            
            <TabsContent value="bookmarks" className="mt-0">
              <ProfileBookmarks />
            </TabsContent>
            
            <TabsContent value="history" className="mt-0">
              <ProfileIPSearchHistory onAddToComparison={handleAddToComparison} />
            </TabsContent>
            
            <TabsContent value="tickets" className="mt-0">
              <ProfileOpenTicket />
            </TabsContent>
            
            <TabsContent value="tenders" className="mt-0">
              <ProfileProposeTender />
            </TabsContent>
          </div>
        </Tabs>
      </Card>

      {/* IP Comparison Tray */}
      {selectedIPs.length > 0 && (
        <IPComparisonTray 
          selectedIPs={selectedIPs} 
          onRemove={handleRemoveFromComparison} 
          onClear={clearComparisonTray}
        />
      )}

      <RequestBRMMintModal
        isOpen={showBRMMintModal}
        onClose={() => setShowBRMMintModal(false)}
      />
    </div>
  );
};

export default Profile;
