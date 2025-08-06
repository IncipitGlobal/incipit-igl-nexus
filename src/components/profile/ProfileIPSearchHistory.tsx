
import React, { useState } from "react";
import { 
  Search, 
  FileText, 
  ArrowUpDown, 
  MessageSquare, 
  Eye,
  Filter,
  RefreshCw
} from "lucide-react";
import ContactIPOwnerModal from "./ContactIPOwnerModal";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface IP {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  tags: string[];
  rank: number;
  revenue: number;
  searchCount: number;
  owner?: {
    name: string;
    company?: string;
    avatar?: string;
    rating: number;
    responseTime: string;
    verificationType: "individual" | "business" | "verified";
  };
}

interface ProfileIPSearchHistoryProps {
  onAddToComparison: (ip: IP) => void;
}

const ProfileIPSearchHistory: React.FC<ProfileIPSearchHistoryProps> = ({ onAddToComparison }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedIPForContact, setSelectedIPForContact] = useState<(IP & { owner: any }) | null>(null);
  
  // Sample IP search history
  const ipSearchHistory: IP[] = [
    {
      id: "ip-1",
      title: "Stellar Dragon",
      thumbnail: "/placeholder.svg",
      category: "Animation",
      tags: ["Character", "Fantasy", "Dragon"],
      rank: 89,
      revenue: 12500,
      searchCount: 45,
    },
    {
      id: "ip-2",
      title: "Urban Beats",
      thumbnail: "/placeholder.svg",
      category: "Music",
      tags: ["Sound Design", "Urban", "Contemporary"],
      rank: 76,
      revenue: 8900,
      searchCount: 32,
    },
    {
      id: "ip-3",
      title: "Cyber Samurai",
      thumbnail: "/placeholder.svg",
      category: "Gaming",
      tags: ["Character", "Cyberpunk", "Game Assets"],
      rank: 94,
      revenue: 25000,
      searchCount: 78,
    },
    {
      id: "ip-4",
      title: "Eco Packaging",
      thumbnail: "/placeholder.svg",
      category: "Industrial Design",
      tags: ["Packaging", "Sustainable", "Eco-friendly"],
      rank: 81,
      revenue: 15800,
      searchCount: 29,
    },
    {
      id: "ip-5",
      title: "Garden Gnome Collection",
      thumbnail: "/placeholder.svg",
      category: "Home & Garden",
      tags: ["Figurines", "Garden", "Collectibles"],
      rank: 67,
      revenue: 7200,
      searchCount: 18,
    },
  ];

  // Filter and sort IPs
  const filteredAndSortedIPs = ipSearchHistory
    .filter(ip => 
      (selectedCategory === "all" || ip.category === selectedCategory) &&
      (searchTerm === "" || 
        ip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ip.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
    )
    .sort((a, b) => {
      if (!sortColumn) return 0;
      
      const direction = sortDirection === "asc" ? 1 : -1;
      
      switch(sortColumn) {
        case "rank":
          return direction * (a.rank - b.rank);
        case "revenue":
          return direction * (a.revenue - b.revenue);
        case "searchCount":
          return direction * (a.searchCount - b.searchCount);
        default:
          return 0;
      }
    });

  // Handle sort column click
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("desc");
    }
  };
  
  // Get unique categories
  const categories = ["all", ...new Set(ipSearchHistory.map(ip => ip.category))];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Search className="size-5 text-purple-600" />
          IP Search History
        </h2>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search by name or tags..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select 
          value={selectedCategory} 
          onValueChange={setSelectedCategory}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category}>
                {category === "all" ? "All Categories" : category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Button variant="outline" size="icon">
          <Filter className="size-4" />
        </Button>
        
        <Button variant="outline" size="icon" onClick={() => {
          setSearchTerm("");
          setSelectedCategory("all");
          setSortColumn(null);
        }}>
          <RefreshCw className="size-4" />
        </Button>
      </div>
      
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>IP Asset</TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("rank")}>
                <div className="flex items-center gap-1">
                  Rank <ArrowUpDown className="size-3" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("revenue")}>
                <div className="flex items-center gap-1">
                  Co-branded Revenue ($) <ArrowUpDown className="size-3" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer" onClick={() => handleSort("searchCount")}>
                <div className="flex items-center gap-1">
                  # Times Searched <ArrowUpDown className="size-3" />
                </div>
              </TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedIPs.map((ip) => (
              <TableRow key={ip.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md overflow-hidden bg-gray-200">
                      <img 
                        src={ip.thumbnail} 
                        alt={ip.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{ip.title}</p>
                      <div className="flex items-center gap-1 flex-wrap">
                        {ip.tags.map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-100 px-1.5 py-0.5 rounded-full text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="bg-gray-100 w-12 h-6 rounded-full flex items-center justify-center text-sm font-medium">
                    {ip.rank}
                  </div>
                </TableCell>
                <TableCell>${ip.revenue.toLocaleString()}</TableCell>
                <TableCell>{ip.searchCount}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-gray-500 hover:text-purple-600"
                      onClick={() => onAddToComparison(ip)}
                      title="Add to comparison"
                    >
                      <span className="font-medium text-xs">A/B</span>
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-gray-500 hover:text-purple-600" 
                      title="View details"
                      onClick={() => {
                        // Navigate to IP details page
                        window.location.href = `/ip-registry/${ip.id}`;
                      }}
                    >
                      <Eye className="size-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-gray-500 hover:text-purple-600"
                      title="Contact IP owner" 
                      onClick={() => {
                        setSelectedIPForContact({
                          ...ip,
                          owner: {
                            name: "TechCorp Inc.",
                            company: "Innovation Labs",
                            avatar: "/placeholder.svg",
                            rating: 4.8,
                            responseTime: "2-4 hours",
                            verificationType: "business" as const
                          }
                        });
                        setContactModalOpen(true);
                      }}
                    >
                      <MessageSquare className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {filteredAndSortedIPs.length === 0 && (
          <div className="text-center py-8">
            <FileText className="mx-auto size-12 text-gray-300" />
            <h3 className="mt-4 text-gray-600">No search history found</h3>
            <p className="text-gray-400 text-sm mt-1">
              Try changing your search criteria
            </p>
          </div>
        )}
      </div>

      {/* Contact IP Owner Modal */}
      {selectedIPForContact && (
        <ContactIPOwnerModal
          isOpen={contactModalOpen}
          onClose={() => {
            setContactModalOpen(false);
            setSelectedIPForContact(null);
          }}
          ipAsset={{
            id: selectedIPForContact.id,
            title: selectedIPForContact.title,
            owner: selectedIPForContact.owner
          }}
        />
      )}
    </div>
  );
};

export default ProfileIPSearchHistory;
