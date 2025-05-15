
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data for the ticker
const TICKER_ITEMS = [
  {
    id: "1",
    title: "Automotive Heritage Museum Collection",
    type: "co-branding",
    deadline: "2025-06-30",
    isNew: true
  },
  {
    id: "2",
    title: "Digital Art NFT Competition",
    type: "competition",
    deadline: "2025-07-15",
    isNew: true
  },
  {
    id: "3",
    title: "Wellness Product Development Tender",
    type: "tender",
    deadline: "2025-08-10",
    isNew: false
  },
  {
    id: "4",
    title: "Museum Exhibition Collaboration",
    type: "event",
    deadline: "2025-09-01",
    isNew: false
  }
];

const CoCreationTicker = () => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      
      setTimeout(() => {
        setCurrentItemIndex((prevIndex) => 
          prevIndex === TICKER_ITEMS.length - 1 ? 0 : prevIndex + 1
        );
        setAnimating(false);
      }, 500);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  const currentItem = TICKER_ITEMS[currentItemIndex];
  const daysRemaining = Math.ceil(
    (new Date(currentItem.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="bg-gray-100 border-b py-2 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-igl-purple">
            <Bell size={18} />
            <span className="text-sm font-medium hidden sm:inline">Co-Creation</span>
          </div>
          
          <Link 
            to={`/co-creation/${currentItem.id}`}
            className={`flex-1 overflow-hidden ${animating ? 'opacity-0' : 'opacity-100'} transition-opacity duration-500`}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm truncate">
                {currentItem.title}
              </span>
              {currentItem.isNew && (
                <Badge className="bg-igl-orange text-white text-xs">NEW</Badge>
              )}
              <span className="text-xs text-gray-500 whitespace-nowrap">
                {daysRemaining} days left
              </span>
            </div>
          </Link>
          
          <Link 
            to="/co-creation"
            className="text-sm text-igl-purple font-medium whitespace-nowrap"
          >
            View All
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CoCreationTicker;
