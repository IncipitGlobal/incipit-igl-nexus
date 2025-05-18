
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Grid2X2, 
  LayoutList, 
  Plus, 
  MoreHorizontal, 
  FileText,
  User,
  CheckCircle,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useUser } from "@/contexts/UserContext";
import { IPClaimModal } from "@/components/ip-assets/IPClaimModal";

// Mock data for IP assets
const mockIPs = [
  {
    id: 1,
    name: "Brand Logo Design",
    type: "Business IP",
    status: "Approved",
    thumbnail: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-15",
  },
  {
    id: 2,
    name: "Corporate Website UX",
    type: "Business IP",
    status: "Pending Review",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-18",
  },
  {
    id: 3,
    name: "Marketing Campaign Visuals",
    type: "Creative Asset IP",
    status: "Approved",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-20",
  },
  {
    id: 4,
    name: "Mobile App Interface",
    type: "Business IP",
    status: "Rejected",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-22",
  },
  {
    id: 5,
    name: "Product Packaging Design",
    type: "Creative Asset IP",
    status: "Pending Review",
    thumbnail: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-25",
  },
  {
    id: 6,
    name: "Corporate Video Series",
    type: "Creative Asset IP",
    status: "Approved",
    thumbnail: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=300&h=200",
    owner: "InciPit Global",
    created: "2023-09-28",
  },
];

const IPAssets = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useUser();
  
  // Mock wallet balance
  const [walletBalance, setWalletBalance] = useState(500);
  
  const handleManageIP = (ipId: number) => {
    toast({
      title: "Managing IP",
      description: `Opening management interface for IP #${ipId}`,
    });
  };

  const handleDisableIP = (ipId: number) => {
    toast({
      title: "IP Disabled",
      description: `IP #${ipId} has been disabled`,
      variant: "destructive",
    });
  };
  
  const handleOpenClaimModal = () => {
    setIsClaimModalOpen(true);
  };
  
  const handleConfirmClaim = (ipType: string) => {
    // Deduct IGL from wallet
    setWalletBalance(prev => prev - 50);
    
    // Close modal
    setIsClaimModalOpen(false);
    
    // Show success toast
    toast({
      title: "IP claim submitted",
      description: "Review process may take up to 3 working days.",
      variant: "default",
    });
  };

  const filteredIPs = mockIPs.filter((ip) => {
    const matchesSearch = ip.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter ? ip.type === typeFilter : true;
    const matchesStatus = statusFilter ? ip.status === statusFilter : true;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "Pending Review":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Approved":
        return <CheckCircle className="h-3.5 w-3.5 mr-1" />;
      case "Pending Review":
        return <Clock className="h-3.5 w-3.5 mr-1" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold tracking-tight">IP Assets</h1>
        
        <div className="flex items-center gap-2">
          <div className="mr-4 text-sm">
            <span className="font-medium">Wallet Balance: </span>
            <span className="text-green-600 font-bold">{walletBalance} IGL</span>
          </div>
          <Button 
            onClick={handleOpenClaimModal}
            className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Claim IP
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search IP by name..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-32 md:w-40">
              <SelectValue placeholder="IP Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Business IP">Business IP</SelectItem>
              <SelectItem value="Creative Asset IP">Creative Asset IP</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32 md:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Approved">Approved</SelectItem>
              <SelectItem value="Pending Review">Pending Review</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-md p-1">
            <Button
              variant="ghost"
              size="icon"
              className={`rounded-md ${viewMode === "grid" ? "bg-white dark:bg-gray-700 text-[#3bbdf4] shadow-sm" : ""}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid2X2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`rounded-md ${viewMode === "list" ? "bg-white dark:bg-gray-700 text-[#3bbdf4] shadow-sm" : ""}`}
              onClick={() => setViewMode("list")}
            >
              <LayoutList className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {filteredIPs.length > 0 ? (
        <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
          {filteredIPs.map((ip) => (
            viewMode === "grid" ? (
              <Card key={ip.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={ip.thumbnail} 
                    alt={ip.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <CardTitle className="text-lg">{ip.name}</CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleManageIP(ip.id)}>Manage</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleDisableIP(ip.id)}
                          className="text-red-600 dark:text-red-400"
                        >
                          Disable
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[#888da9]" />
                        <span className="text-sm text-[#888da9]">Type:</span>
                      </div>
                      <span className="text-sm font-medium text-[#1d1f33]">{ip.type}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-[#888da9]" />
                        <span className="text-sm text-[#888da9]">Owner:</span>
                      </div>
                      <span className="text-sm font-medium text-[#1d1f33]">{ip.owner}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <div className="w-full flex items-center justify-between">
                    <Badge variant="secondary" className={`flex items-center ${getStatusColor(ip.status)}`}>
                      {getStatusIcon(ip.status)}
                      {ip.status}
                    </Badge>
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                      onClick={() => handleManageIP(ip.id)}
                    >
                      Manage IP
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ) : (
              <Card key={ip.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-48 md:h-full">
                    <img 
                      src={ip.thumbnail} 
                      alt={ip.name}
                      className="w-full h-40 md:h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col flex-grow">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <CardTitle className="text-lg">{ip.name}</CardTitle>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleManageIP(ip.id)}>Manage</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDisableIP(ip.id)}
                              className="text-red-600 dark:text-red-400"
                            >
                              Disable
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-[#888da9]" />
                            <span className="text-sm text-[#888da9]">Type:</span>
                            <span className="text-sm font-medium text-[#1d1f33]">{ip.type}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-[#888da9]" />
                            <span className="text-sm text-[#888da9]">Owner:</span>
                            <span className="text-sm font-medium text-[#1d1f33]">{ip.owner}</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-start">
                            <Badge variant="secondary" className={`flex items-center ${getStatusColor(ip.status)}`}>
                              {getStatusIcon(ip.status)}
                              {ip.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-[#888da9]">Created:</span>
                            <span className="text-sm font-medium text-[#1d1f33]">{ip.created}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-2 justify-end">
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
                        onClick={() => handleManageIP(ip.id)}
                      >
                        Manage IP
                      </Button>
                    </CardFooter>
                  </div>
                </div>
              </Card>
            )
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-60 bg-gray-50 dark:bg-gray-800 rounded-md border border-dashed border-gray-300 dark:border-gray-600">
          <div className="text-center">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-gray-200">No IP assets found</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {searchQuery || typeFilter || statusFilter ? 
                "Try adjusting your search or filters" : 
                "Get started by claiming a new IP asset"}
            </p>
            <div className="mt-6">
              <Button
                onClick={handleOpenClaimModal}
                className="bg-gradient-to-r from-[#a259ff] to-[#3bbdf4] hover:opacity-90 text-white"
              >
                <Plus className="mr-2 h-4 w-4" /> Claim IP
              </Button>
            </div>
          </div>
        </div>
      )}
      
      <IPClaimModal 
        isOpen={isClaimModalOpen} 
        onClose={() => setIsClaimModalOpen(false)} 
        onConfirm={handleConfirmClaim}
        currentBalance={walletBalance}
      />
    </div>
  );
};

export default IPAssets;
