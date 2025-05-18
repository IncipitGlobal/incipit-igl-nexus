
import React, { useState } from "react";
import { Bookmark, X, Tag, Filter, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProfileBookmarks: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<string>("newest");
  
  // Sample bookmarked items
  const bookmarks = [
    {
      id: "ip-1",
      type: "ip",
      title: "Stellar Dragon",
      thumbnail: "/placeholder.svg",
      category: "Animation",
      tags: ["Character", "Fantasy", "Dragon"],
      date: "2025-05-10",
      views: 4250,
    },
    {
      id: "tender-1",
      type: "tender",
      title: "Fashion Accessories Co-branded Collection",
      thumbnail: "/placeholder.svg",
      category: "Fashion",
      tags: ["Accessories", "Co-branding", "Seasonal"],
      date: "2025-05-05",
      deadline: "2025-06-15",
    },
    {
      id: "ip-2",
      type: "ip",
      title: "Urban Beats",
      thumbnail: "/placeholder.svg",
      category: "Music",
      tags: ["Sound Design", "Urban", "Contemporary"],
      date: "2025-05-01",
      views: 3800,
    },
    {
      id: "opportunity-1",
      type: "opportunity",
      title: "Eco-friendly Packaging Partnership",
      thumbnail: "/placeholder.svg",
      category: "Sustainability",
      tags: ["Packaging", "Eco-friendly", "Partnership"],
      date: "2025-04-28",
      participants: 12,
    },
    {
      id: "ip-3",
      type: "ip",
      title: "Cyber Samurai",
      thumbnail: "/placeholder.svg",
      category: "Gaming",
      tags: ["Character", "Cyberpunk", "Game Assets"],
      date: "2025-04-25",
      views: 6700,
    },
  ];
  
  // Filter and sort bookmarks
  const filteredBookmarks = bookmarks
    .filter(bookmark => selectedCategory === "all" || bookmark.type === selectedCategory)
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
    });
  
  // Get bookmark item background based on type
  const getBookmarkBackground = (type: string) => {
    switch(type) {
      case 'ip':
        return 'bg-purple-50 border-purple-200';
      case 'tender': 
        return 'bg-blue-50 border-blue-200';
      case 'opportunity':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };
  
  // Get bookmark badge based on type
  const getBookmarkBadge = (type: string) => {
    switch(type) {
      case 'ip':
        return 'bg-purple-100 text-purple-800';
      case 'tender': 
        return 'bg-blue-100 text-blue-800';
      case 'opportunity':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Bookmark className="size-5 text-purple-600" />
          My Bookmarks
        </h2>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <Tabs defaultValue="all" className="w-full md:w-auto">
          <TabsList>
            <TabsTrigger 
              value="all" 
              onClick={() => setSelectedCategory("all")}
            >
              All
            </TabsTrigger>
            <TabsTrigger 
              value="ip" 
              onClick={() => setSelectedCategory("ip")}
            >
              IP Assets
            </TabsTrigger>
            <TabsTrigger 
              value="tender" 
              onClick={() => setSelectedCategory("tender")}
            >
              Tenders
            </TabsTrigger>
            <TabsTrigger 
              value="opportunity" 
              onClick={() => setSelectedCategory("opportunity")}
            >
              Opportunities
            </TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex items-center gap-2">
          <Select 
            value={sortOrder} 
            onValueChange={setSortOrder}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="icon">
            <Filter className="size-4" />
          </Button>
        </div>
      </div>
      
      {filteredBookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBookmarks.map((bookmark) => (
            <div 
              key={bookmark.id} 
              className={`rounded-lg border p-4 relative ${getBookmarkBackground(bookmark.type)}`}
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-2 right-2 h-7 w-7 text-gray-400 hover:text-gray-700"
              >
                <X className="size-4" />
              </Button>
              
              <div className="flex gap-3">
                <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-200 flex-shrink-0">
                  <img 
                    src={bookmark.thumbnail} 
                    alt={bookmark.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${getBookmarkBadge(bookmark.type)}`}>
                      {bookmark.type === 'ip' ? 'IP Asset' : bookmark.type === 'tender' ? 'Tender' : 'Opportunity'}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="size-3" /> {new Date(bookmark.date).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <h3 className="font-medium truncate">{bookmark.title}</h3>
                  
                  <div className="flex items-center gap-1 flex-wrap">
                    <Tag className="size-3 text-gray-500" />
                    {bookmark.tags.map((tag, index) => (
                      <span key={index} className="text-xs text-gray-600">
                        {tag}{index < bookmark.tags.length - 1 ? ',' : ''} 
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-200">
                <Button variant="outline" className="w-full text-sm" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Bookmark className="mx-auto size-12 text-gray-300" />
          <h3 className="mt-4 text-gray-600">No bookmarks found</h3>
          <p className="text-gray-400 text-sm mt-1">
            You haven't saved any {selectedCategory !== 'all' ? selectedCategory : ''} bookmarks yet.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileBookmarks;
