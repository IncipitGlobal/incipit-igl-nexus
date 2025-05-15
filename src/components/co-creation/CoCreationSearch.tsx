
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CoCreationSearchProps {
  initialType?: string;
  initialCountry?: string;
  initialCategory?: string;
  initialPrize?: string;
}

const CoCreationSearch: React.FC<CoCreationSearchProps> = ({
  initialType = "",
  initialCountry = "",
  initialCategory = "",
  initialPrize = "",
}) => {
  const navigate = useNavigate();
  
  const [type, setType] = useState(initialType);
  const [country, setCountry] = useState(initialCountry);
  const [category, setCategory] = useState(initialCategory);
  const [prize, setPrize] = useState(initialPrize);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    setType(initialType);
    setCountry(initialCountry);
    setCategory(initialCategory);
    setPrize(initialPrize);
  }, [initialType, initialCountry, initialCategory, initialPrize]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    
    if (type) params.set("type", type);
    if (country) params.set("country", country);
    if (category) params.set("category", category);
    if (prize) params.set("prize", prize);
    if (keyword) params.set("keyword", keyword);
    
    navigate({
      pathname: "/co-creation",
      search: params.toString()
    });
  };

  const handleReset = () => {
    setType("");
    setCountry("");
    setCategory("");
    setPrize("");
    setKeyword("");
    navigate("/co-creation");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Search size={24} className="text-gray-500" />
        <h2 className="text-xl font-semibold">Find Co-Creation Opportunities</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="md:col-span-2">
          <Input
            type="text"
            placeholder="Search by keyword"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full"
          />
        </div>
        
        <div>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger>
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="co-branding">Co-branding</SelectItem>
              <SelectItem value="tender">Tender</SelectItem>
              <SelectItem value="event">Event</SelectItem>
              <SelectItem value="competition">Competition</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger>
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              <SelectItem value="us">United States</SelectItem>
              <SelectItem value="uk">United Kingdom</SelectItem>
              <SelectItem value="ca">Canada</SelectItem>
              <SelectItem value="au">Australia</SelectItem>
              <SelectItem value="fr">France</SelectItem>
              <SelectItem value="de">Germany</SelectItem>
              <SelectItem value="it">Italy</SelectItem>
              <SelectItem value="jp">Japan</SelectItem>
              <SelectItem value="global">Global</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="art">Art & Design</SelectItem>
              <SelectItem value="automotive">Automotive</SelectItem>
              <SelectItem value="celebrity">Celebrities & Sports</SelectItem>
              <SelectItem value="fashion">Fashion</SelectItem>
              <SelectItem value="gaming">Gaming</SelectItem>
              <SelectItem value="wellness">Wellness</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
              <SelectItem value="music">Music</SelectItem>
              <SelectItem value="education">Education</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <Select value={prize} onValueChange={setPrize}>
            <SelectTrigger>
              <SelectValue placeholder="Prize Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Prize</SelectItem>
              <SelectItem value="under5k">Under 5,000 IGL</SelectItem>
              <SelectItem value="5k-25k">5,000 - 25,000 IGL</SelectItem>
              <SelectItem value="25k-100k">25,000 - 100,000 IGL</SelectItem>
              <SelectItem value="over100k">Over 100,000 IGL</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="md:col-span-2 flex gap-3">
          <Button onClick={handleSearch} className="bg-igl-purple hover:bg-igl-purple/90 flex-1">
            Search
          </Button>
          <Button onClick={handleReset} variant="outline" className="flex-1">
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CoCreationSearch;
